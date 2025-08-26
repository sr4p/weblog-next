import type { CollectionConfig } from 'payload'

import { authenticated } from '../../access/authenticated'

export enum ERole {
  SUPER_ADMIN = 'super-admin',
  ADMIN = 'admin',
  EDITOR = 'editor',
  OUTSOURCE = 'outsource',
  CONTRIBUTOR = 'contributor',
}

export const RolePermissions: CollectionConfig = {
  slug: 'role-permissions',
  access: {
    admin: authenticated,
    create: authenticated,
    delete: authenticated,
    read: authenticated,
    update: authenticated,
  },
  admin: {
    group: {
      title: 'การจัดการสิทธิ์การเข้าถึง',
    },
    defaultColumns: ['title', 'group', 'role'],
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'group',
      type: 'select',
      options: ['internal', 'external'],
      required: true,
    },
    {
      name: 'role',
      type: 'select',
      options: [ERole.SUPER_ADMIN, ERole.ADMIN, ERole.EDITOR, ERole.OUTSOURCE, ERole.CONTRIBUTOR],
      defaultValue: 'editor',
      required: true,
    },
  ],
  /*

  internal
  external

  Super Admin
  Admin
  Editor
  Outsource
  Contributor
  */
  timestamps: true,
}
