-- Supply a validated UTC timestamp and an escaped repository label, or an empty label.
WITH report_time AS (
    SELECT
        TIMESTAMP '{{SNAPSHOT_UTC}}' AS snapshot_at,
        '{{FIRST_CONTRIBUTOR_LABEL}}' AS first_contributor_label
), open_prs AS (
    SELECT
        number,
        title,
        html_url,
        author,
        author_association,
        is_draft,
        created_at,
        updated_at,
        CAST(FLOOR(EPOCH(snapshot_at - updated_at) / 86400) AS INTEGER) AS idle_days,
        is_draft IS FALSE
            AND updated_at <= snapshot_at - INTERVAL '14 days' AS stale_non_draft,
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
SELECT *, first_contributor_source IS NOT NULL AS first_time_contributor
FROM open_prs
WHERE stale_non_draft OR first_contributor_source IS NOT NULL
ORDER BY stale_non_draft DESC, updated_at, number;
