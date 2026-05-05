import { execSync } from 'child_process';

/**
 * Executes a SQL query using the team-db CLI and returns the result as an array of objects.
 * @param sql The SQL statement to execute.
 * @returns An array of results.
 */
export function query<T>(sql: string): T[] {
  try {
    // Escape double quotes for the shell command
    const escapedSql = sql.replace(/"/g, '\\"');
    const output = execSync(`team-db "${escapedSql}"`).toString();
    return JSON.parse(output);
  } catch (error) {
    console.error('Database query error:', error);
    return [];
  }
}

/**
 * Executes a SQL statement using the team-db CLI.
 * @param sql The SQL statement to execute.
 */
export function execute(sql: string): void {
  try {
    const escapedSql = sql.replace(/"/g, '\\"');
    execSync(`team-db "${escapedSql}"`);
  } catch (error) {
    console.error('Database execution error:', error);
    throw error;
  }
}

/**
 * Escapes a string for use in a SQL query.
 * @param str The string to escape.
 * @returns The escaped string.
 */
export function escapeSql(str: string): string {
  return str.replace(/'/g, "''");
}
