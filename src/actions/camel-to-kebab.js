/**
 * camelケースのテキストをkebabケースに変換
 * @param {string} text
 * @returns {string}
 */
export function camelToKebab(text) {
	return text.replaceAll(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
}
