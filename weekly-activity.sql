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
),
merged_prs AS (
    SELECT COUNT(*) AS total,
        LIST(STRUCT_PACK(number := number, title := title, merged_at := STRFTIME(merged_at, '%Y-%m-%dT%H:%M:%SZ'))
            ORDER BY merged_at DESC, number DESC) AS records
    FROM pull_requests, week
    WHERE merged_at >= starts_at AND merged_at < ends_at
)
SELECT
    new_issues.total AS new_issues,
    new_prs.total AS new_prs,
    to_json(COALESCE(new_issues.numbers, []::INTEGER[]))::VARCHAR AS issue_numbers,
    to_json(COALESCE(new_prs.numbers, []::INTEGER[]))::VARCHAR AS pr_numbers,
    merged_prs.total AS merged_prs,
    to_json(COALESCE(merged_prs.records, []))::VARCHAR AS merged_records
FROM new_issues, new_prs, merged_prs;
