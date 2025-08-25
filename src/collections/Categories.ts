import type { CollectionConfig } from 'payload'

import { anyone } from '../access/anyone'
import { authenticated } from '../access/authenticated'
import { slugField } from '@/fields/slug'

export const Categories: CollectionConfig = {
  slug: 'categories',
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  admin: {
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'site',
      type: 'text',
      required: true,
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
