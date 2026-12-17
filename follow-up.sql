-- Supply the UTC snapshot and reporting bounds, and an escaped repository label.
WITH report_time AS (
    SELECT
        TIMESTAMP '{{SNAPSHOT_UTC}}' AS snapshot_at,
        TIMESTAMP '{{WEEK_START_UTC}}' AS starts_at,
        TIMESTAMP '{{WEEK_END_UTC}}' AS ends_at,
        '{{FIRST_CONTRIBUTOR_LABEL}}' AS first_contributor_label
), open_prs AS (
    SELECT
        number,
        title,
        html_url,
        author,
        author_is_bot,
        author_association,
        is_draft,
        created_at,
        updated_at,
        starts_at,
        ends_at,
        CAST(FLOOR(EPOCH(snapshot_at - updated_at) / 86400) AS INTEGER) AS idle_days,
        updated_at + INTERVAL '14 days' AS threshold_at,
        is_draft IS FALSE AND threshold_at <= snapshot_at AS stale_non_draft,
        CASE
            WHEN author_is_bot IS NOT FALSE THEN NULL
            WHEN author_association IN ('FIRST_TIMER', 'FIRST_TIME_CONTRIBUTOR') THEN 'association'
            WHEN first_contributor_label <> '' AND list_contains(
                list_transform(labels, lambda label : lower(label)), lower(first_contributor_label)
            ) THEN 'label'
        END AS first_contributor_source
    FROM pull_requests
    CROSS JOIN report_time
    WHERE state = 'open'
)
SELECT
    * EXCLUDE (starts_at, ends_at, threshold_at),
    first_contributor_source IS NOT NULL AS first_time_contributor,
    COALESCE(
        stale_non_draft
            AND threshold_at >= starts_at AND threshold_at < ends_at, FALSE
    ) AS reached_threshold_this_week,
    COALESCE(
        first_contributor_source IS NOT NULL
            AND created_at >= starts_at AND created_at < ends_at, FALSE
    ) AS newcomer_opened_this_week
FROM open_prs
WHERE stale_non_draft OR first_contributor_source IS NOT NULL
ORDER BY stale_non_draft DESC, updated_at, number;
