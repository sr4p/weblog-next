import type { CollectionConfig } from 'payload'

import { authenticated } from '../../access/authenticated'

export enum EAccess {
  ALL = 'all',
  CREATE_CONTENT_SELF = 'create-content-self',
  READ_CONTENT_SELF = 'read-content-self',
  UPDATE_CONTENT_SELF = 'update-content-self',
  DELETE_CONTENT_SELF = 'delete-content-self',
  CREATE_CONTENT_OTHER = 'create-content-other',
  READ_CONTENT_OTHER = 'read-content-other',
  UPDATE_CONTENT_OTHER = 'update-content-other',
  DELETE_CONTENT_OTHER = 'delete-content-other',
}
export const AccessPermissions: CollectionConfig = {
  slug: 'access-permissions',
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
    useAsTitle: 'role',
  },
  fields: [
    {
      name: 'role',
      type: 'relationship',
      relationTo: 'role-permissions',
      admin: {
        allowEdit: false,
      },
      required: true,
    },
    {
      name: 'access',
      type: 'select',
      options: [
        EAccess.ALL,
        EAccess.CREATE_CONTENT_SELF,
        EAccess.READ_CONTENT_SELF,
        EAccess.UPDATE_CONTENT_SELF,
        EAccess.DELETE_CONTENT_SELF,
        EAccess.CREATE_CONTENT_OTHER,
        EAccess.READ_CONTENT_OTHER,
        EAccess.UPDATE_CONTENT_OTHER,
        EAccess.DELETE_CONTENT_OTHER,
      ],
      required: true,
      hasMany: true,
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
