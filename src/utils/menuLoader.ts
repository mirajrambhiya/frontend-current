/**
 * Shared menu loader that fetches and caches both the navbar menu JSON
 * and admin-only routes (sections removed from the navbar but still used
 * for title resolution and sidebar building on their dedicated pages).
 *
 * The merged result is cached in module scope so subsequent calls are instant.
 */

export type MenuItem = {
  label: string;
  path?: string;
  url?: string;
  hasDropdown?: boolean;
  hasPdf?: boolean;
  children?: MenuItem[];
};

type MenuResponse = {
  menu: MenuItem[];
};

type AdminRoutesResponse = {
  sections: MenuItem[];
};

const CMS_BACKEND_URL =
  import.meta.env.VITE_CMS_BACKEND_URL || "http://localhost:3001";

let cachedMenu: MenuItem[] | null = null;
let cachedMenuPromise: Promise<MenuItem[]> | null = null;

/**
 * Loads the full menu (navbar + admin-only sections merged).
 * Results are cached in module scope for the lifetime of the page.
 */
export async function loadMenu(): Promise<MenuItem[]> {
  if (cachedMenu) return cachedMenu;
  if (!cachedMenuPromise) {
    cachedMenuPromise = (async () => {
      // Fetch all route sources in parallel
      const [menuRes, adminRes, footerRes] = await Promise.all([
        fetch(`${CMS_BACKEND_URL}/menu-bar-json`),
        fetch(`${CMS_BACKEND_URL}/admin-upload-routes`).catch(() => null),
        fetch(`${CMS_BACKEND_URL}/footer-links`).catch(() => null),
      ]);

      if (!menuRes.ok) {
        throw new Error(`Failed to load menu (${menuRes.status})`);
      }
      const menuData = (await menuRes.json()) as MenuResponse;
      if (!menuData?.menu || !Array.isArray(menuData.menu)) {
        throw new Error("Menu payload is invalid");
      }

      let merged = [...menuData.menu];

      // Merge admin-only sections (Waste Management, Environmental Quality, etc.)
      if (adminRes && adminRes.ok) {
        const adminData = (await adminRes.json()) as AdminRoutesResponse;
        if (adminData?.sections && Array.isArray(adminData.sections)) {
          merged = [...merged, ...adminData.sections];
        }
      }

      // Merge footer important links (CEPI, Reports, Events, etc.)
      if (footerRes && footerRes.ok) {
        const footerData = (await footerRes.json()) as AdminRoutesResponse;
        if (footerData?.sections && Array.isArray(footerData.sections)) {
          merged = [...merged, ...footerData.sections];
        }
      }

      cachedMenu = merged;
      return merged;
    })().finally(() => {
      cachedMenuPromise = null;
    });
  }
  return cachedMenuPromise;
}

/**
 * Walk the menu tree looking for an item with the given path.
 * Returns the label if found, null otherwise.
 */
export function findMenuLabelByPath(
  items: MenuItem[],
  routePath: string
): string | null {
  for (const item of items) {
    if (item.path === routePath) return item.label;
    if (item.children?.length) {
      const childHit = findMenuLabelByPath(item.children, routePath);
      if (childHit) return childHit;
    }
  }
  return null;
}

/**
 * Walk the menu tree looking for an item with the given path.
 * Returns the full MenuItem if found, null otherwise.
 */
export function findMenuItemByPath(
  items: MenuItem[],
  routePath: string
): MenuItem | null {
  for (const item of items) {
    if (item.path === routePath) return item;
    if (item.children?.length) {
      const childHit = findMenuItemByPath(item.children, routePath);
      if (childHit) return childHit;
    }
  }
  return null;
}
