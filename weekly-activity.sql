-- Both placeholders are UTC timestamps (YYYY-MM-DD HH:MM:SS).
WITH week AS (
    SELECT
        TIMESTAMP '{{WEEK_START_UTC}}' AS starts_at,
        TIMESTAMP '{{WEEK_END_UTC}}' AS ends_at
),
new_issues AS (
    SELECT COUNT(*) AS total, LIST(issues.number ORDER BY issues.number) AS numbers
    FROM issues, week
    WHERE created_at >= starts_at AND created_at < ends_at
),
new_prs AS (
    SELECT COUNT(*) AS total, LIST(pull_requests.number ORDER BY pull_requests.number) AS numbers
    FROM pull_requests, week
    WHERE created_at >= starts_at AND created_at < ends_at
)
SELECT
    new_issues.total AS new_issues,
    new_prs.total AS new_prs,
    to_json(COALESCE(new_issues.numbers, []::INTEGER[]))::VARCHAR AS issue_numbers,
    to_json(COALESCE(new_prs.numbers, []::INTEGER[]))::VARCHAR AS pr_numbers
FROM new_issues, new_prs;
