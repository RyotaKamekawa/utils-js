/**
 * kebabケースのテキストをcamelケースに変換
 * @param {string} text
 * @returns {string}
 */
export function kebabToCamel(text) {
	return text.replaceAll(/-([a-z])/g, (_, c) => c.toUpperCase());
}
