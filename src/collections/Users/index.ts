import type { CollectionConfig } from 'payload'

import { authenticated } from '../../access/authenticated'

export const Users: CollectionConfig = {
  slug: 'users',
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
    defaultColumns: ['name', 'email', 'role'],
    useAsTitle: 'name',
  },
  auth: true,
  fields: [
    {
      name: 'name',
      type: 'text',
    },
    {
      name: 'role',
      type: 'relationship',
      relationTo: 'role-permissions',
      required: true,
      admin: {
        allowEdit: false,
        allowCreate: false,
      },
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
