-- Supply the snapshot time as a validated UTC timestamp (YYYY-MM-DD HH:MM:SS).
WITH report_time AS (
    SELECT TIMESTAMP '{{SNAPSHOT_UTC}}' AS snapshot_at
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
        author_is_bot IS FALSE
            AND COALESCE(author_association IN ('FIRST_TIMER', 'FIRST_TIME_CONTRIBUTOR'), FALSE)
            AS first_time_contributor
    FROM pull_requests
    CROSS JOIN report_time
    WHERE state = 'open'
)
SELECT *
FROM open_prs
WHERE stale_non_draft OR first_time_contributor
ORDER BY stale_non_draft DESC, updated_at, number;
