-- Both placeholders are UTC timestamps (YYYY-MM-DD HH:MM:SS).
WITH week AS (
    SELECT
        TIMESTAMP '{{WEEK_START_UTC}}' AS starts_at,
        TIMESTAMP '{{WEEK_END_UTC}}' AS ends_at
)
SELECT
    (SELECT COUNT(*) FROM issues, week
        WHERE created_at >= starts_at AND created_at < ends_at) AS new_issues,
    (SELECT COUNT(*) FROM pull_requests, week
        WHERE created_at >= starts_at AND created_at < ends_at) AS new_prs;
