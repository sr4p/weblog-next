import type { CollectionConfig } from 'payload'

import { anyone } from '../access/anyone'
import { authenticated } from '../access/authenticated'

export const Categories: CollectionConfig = {
  slug: 'categories',
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  admin: {
    // baseListFilter: () => ({ channel: { exists: true, not_equals: null } }),
    defaultColumns: ['title'],
    useAsTitle: 'title',
    // listSearchableFields: ['title', 'channel', 'slug'],
    group: {
      title: 'จัดการหมวดหมู่',
    },
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'channel',
      type: 'relationship',
      relationTo: 'channels',
      required: true,
      admin: {
        allowEdit: false,
        allowCreate: false,
      },
    },
    {
      name: 'parent',
      type: 'text',
      hidden: true,
      required: false,
    },
    {
      name: 'breadcrumbs',
      type: 'array',
      fields: [],
      hidden: true,
      required: false,
    },
    {
      name: 'slug',
      type: 'text',
      admin: {},
      hooks: {
        beforeChange: [
          ({ data, operation }) => {
            return !data?.slug && operation === 'create'
              ? data?.title?.toLowerCase().replace(/ /g, '-')
              : data?.slug
          },
        ],
      },
    },
    // {
    //   name: 'isActive',
    //   label: 'Active',
    //   type: 'radio',
    //   options: [
    //     {
    //       label: 'Open',
    //       value: 'open',
    //     },
    //     {
    //       label: 'Close',
    //       value: 'close',
    //     },
    //   ],
    //   defaultValue: 'close',
    //   admin: {
    //     layout: 'horizontal',
    //   },
    // },
    // ...slugField(),
  ],
}
