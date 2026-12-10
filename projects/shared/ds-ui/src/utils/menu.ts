// Builds the tenant navigation tree from config.menuMeta.
// Shared by SiteHeader (header dropdowns) and the runtime sidebar so both show the same groups.
//
// menuMeta shape (written by the Menu & Page Builder):
//   __order: string[]                       — display order of pages and group keys
//   'group:<key>': { label, visibility, isGroup: true }
//   '/route': { label, visibility, badge, group?: 'group:<key>' | '', indent? }
//
// A page belongs to a group when its `group` field names that group. Older configs that
// only have `indent` (no `group` field) fall back to: the nearest group above the page.

export interface MenuLink {
  route: string;
  label: string;
  badge: string;
}

export interface MenuGroupNode {
  type: 'group';
  key: string;
  label: string;
  /** Sidebar starts with this group expanded. Default false (closed). */
  defaultOpen: boolean;
  children: MenuLink[];
}

export type MenuNode = ({ type: 'link' } & MenuLink) | MenuGroupNode;

export type MenuSurface = 'header' | 'sidebar' | 'footer';

export function isMenuGroupKey(key: string, meta: Record<string, any>): boolean {
  return String(key).startsWith('group:') || Boolean(meta[key]?.isGroup);
}

export function buildMenuNodes(
  menuMeta: Record<string, any>,
  rawRoutes: string[],
  surface: MenuSurface,
  labelFor: (route: string) => string = (r) => (r === '/' ? 'Home' : r)
): MenuNode[] {
  const meta = menuMeta || {};
  const order: string[] = Array.from(new Set([
    ...(Array.isArray(meta.__order) ? meta.__order : []),
    ...rawRoutes
  ]));

  // 'hidden' hides everywhere; 'header' / 'sidebar' / 'footer' limit to specific surfaces.
  const showOn = (m: Record<string, any>) => {
    const vis = m.visibility || 'both';
    if (vis === 'hidden') return false;
    if (surface === 'header') {
      if (m.header !== undefined) return Boolean(m.header);
      return vis === 'both' || vis === 'header' || vis === 'all';
    }
    if (surface === 'footer') {
      if (m.footer !== undefined) return Boolean(m.footer);
      return vis === 'footer' || vis === 'all';
    }
    if (m.sidebar !== undefined) return Boolean(m.sidebar);
    return vis === 'both' || vis === 'sidebar' || vis === 'all';
  };

  const nodes: MenuNode[] = [];
  const groups = new Map<string, MenuGroupNode>();

  // Pass 1: create every group node up front, so a page can join a group listed later.
  for (const key of order) {
    if (!isMenuGroupKey(key, meta)) continue;
    const m = meta[key] || {};
    groups.set(key, {
      type: 'group',
      key,
      label: String(m.label || String(key).replace(/^group:/, '')).trim(),
      defaultOpen: Boolean(m.defaultOpen),
      children: []
    });
  }

  // Pass 2: walk the menu order once, so groups and links keep their builder positions.
  let activeGroup: MenuGroupNode | null = null;
  for (const key of order) {
    if (isMenuGroupKey(key, meta)) {
      activeGroup = groups.get(key) || null;
      if (activeGroup && (meta[key]?.visibility || 'both') !== 'hidden') nodes.push(activeGroup);
      continue;
    }
    if (!rawRoutes.includes(key)) continue;

    const m = meta[key] || {};
    if (!showOn(m)) continue;

    const link: MenuLink = {
      route: key,
      label: String(m.label || '').trim() || labelFor(key),
      badge: m.badge ? String(m.badge) : ''
    };

    const hasExplicitField = Object.prototype.hasOwnProperty.call(m, 'group');
    const explicitGroup = hasExplicitField && m.group ? groups.get(m.group) : undefined;
    const legacyGroup = !hasExplicitField && Number(m.indent || 0) > 0 ? activeGroup : null;
    const target = explicitGroup ?? legacyGroup;

    if (target) {
      target.children.push(link);
    } else {
      nodes.push({ type: 'link', ...link });
    }
  }

  // A group with no visible pages is not shown.
  return nodes.filter((n) => n.type === 'link' || n.children.length > 0);
}
