/**
 * Superforms stores tainted state as a tree of boolean leaves. A selected field
 * can therefore be represented by an object when its value is an arbitrary type.
 */
export function isTainted(value: unknown): boolean {
	if (value === true) return true;
	if (value === null || typeof value !== "object") return false;

	return Object.values(value).some(isTainted);
}
