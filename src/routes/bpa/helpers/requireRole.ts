export function requireRole(roles: string[], allowedRoles: string[]) {
   return allowedRoles.some((role) => roles.includes(role))
}
