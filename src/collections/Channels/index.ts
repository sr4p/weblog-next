import type { CollectionConfig } from 'payload'

import { authenticated } from '../../access/authenticated'

export const Channels: CollectionConfig = {
  slug: 'channels',
  access: {
    admin: authenticated,
    create: authenticated,
    delete: authenticated,
    read: authenticated,
    update: authenticated,
  },
  admin: {
    group: {
      title: 'Channel Content',
    },
    defaultColumns: ['title', 'slug'],
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
    },
    {
      name: 'slug',
      type: 'text',
      // required: true,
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
  ],
  timestamps: true,
}
