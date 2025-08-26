import { PayloadRequest, type CollectionConfig } from 'payload'
import {
  AlignFeature,
  BlocksFeature,
  FixedToolbarFeature,
  HeadingFeature,
  HorizontalRuleFeature,
  InlineToolbarFeature,
  lexicalEditor,
  StrikethroughFeature,
  UploadFeature,
} from '@payloadcms/richtext-lexical'

import { authenticated } from '../../access/authenticated'
import { authenticatedOrPublished } from '../../access/authenticatedOrPublished'
import { Banner } from '../../blocks/Banner/config'
import { Code } from '../../blocks/Code/config'
import { MediaBlock } from '../../blocks/MediaBlock/config'

import { populateAuthors } from './hooks/populateAuthors'
import { revalidateDelete, revalidatePost } from './hooks/revalidatePost'
import { logDataHook } from './hooks/logDataHook'

import { generatePreviewPath } from '@/utilities/generatePreviewPath'

export const News: CollectionConfig = {
  slug: 'news',
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  defaultPopulate: {
    title: true,
    slug: true,
    categories: true,
    meta: {
      image: true,
      description: true,
    },
    status: true,
    Date: {
      publishedAt: true,
      createdAt: true,
      expirationAt: true,
    },
    authors: true,
  },
  admin: {
    group: {
      title: 'Site Content',
    },
    // defaultColumns: ['title', 'slug', 'updatedAt', 'groupCategories'],
    livePreview: {
      url: ({ data, req }) => {
        const path = generatePreviewPath({
          slug: typeof data?.slug === 'string' ? data.slug : '',
          collection: 'news',
          req,
        })
        return path
      },
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: typeof data?.slug === 'string' ? data.slug : '',
        collection: 'news',
        req,
      }),
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      index: true,
      required: true,
    },
    {
      name: 'shortName',
      type: 'text',
      label: 'Short Name',
    },
    // {
    //   name: 'shortName',
    //   type: 'text',
    //   index: true,
    //   label: 'Short Name',
    //   admin: {
    //     components: {
    //       Field: {
    //         path: '@/fields/slug/SlugComponent#SlugComponent',
    //         clientProps: {
    //           field: { label: 'Short Name', name: 'shortName' },
    //           fieldToUse: 'title',
    //           readOnly: false,
    //         },
    //       },
    //     },
    //   },
    // },
    {
      name: 'entryUrl',
      label: 'Entry URL',
      type: 'text',
    },
    {
      name: 'redirect',
      label: 'Redirect',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        description: '(Check this box for redirect entry to another page.)',
      },
    },
    {
      name: 'summary',
      type: 'textarea',
      label: 'Summary',
      required: true,
    },
    {
      name: 'body',
      label: 'Body',
      type: 'richText',
      admin: {},
      hooks: {},
      editor: lexicalEditor({
        features: ({ rootFeatures, defaultFeatures }) => {
          return [
            ...defaultFeatures,
            ...rootFeatures,
            HeadingFeature({ enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4'] }),
            BlocksFeature({ blocks: [Banner, Code, MediaBlock] }),
            FixedToolbarFeature(),
            InlineToolbarFeature(),
            HorizontalRuleFeature(),
            UploadFeature(),
            AlignFeature(),
            StrikethroughFeature(),
          ]
        },
      }),
      required: true,
    },
    {
      name: 'coverImage',
      label: 'Thumbnail',
      type: 'upload',
      admin: {},
      relationTo: 'media',
    },
    {
      name: 'galleryImage',
      label: 'Gallery',
      type: 'upload',
      admin: {},
      hasMany: true,
      maxRows: 100,
      relationTo: 'media',
    },
    {
      name: 'categoriesContent',
      index: true,
      type: 'relationship',
      admin: {
        hidden: true,
      },
      relationTo: 'categories',
      hasMany: true,
    },
    {
      name: 'categories',
      type: 'relationship',
      relationTo: 'categories',
      hasMany: true,
      admin: {
        position: 'sidebar',
        components: {
          Field: {
            path: '@/collections/News/components/fields/select/categories/CategoriesSelect.server#CategoriesSelectServer',
            serverProps: {
              site: 'news',
            },
          },
        },
      },
    },
    {
      name: 'status',
      label: 'Status',
      type: 'select',
      required: true,
      admin: {
        position: 'sidebar',
      },
      options: [
        { label: 'Draft', value: 'draft' },
        { label: 'Open', value: 'open' },
        { label: 'Closed', value: 'closed' },
      ],
      defaultValue: 'draft',
    },
    {
      name: 'Date',
      type: 'group',
      admin: {
        position: 'sidebar',
      },
      fields: [
        {
          name: 'publishedAt',
          label: 'Auto Publish Date',
          type: 'date',
          admin: {
            date: {
              pickerAppearance: 'dayAndTime',
            },
          },
          hooks: {
            beforeChange: [
              ({ siblingData, value }) => {
                if (siblingData._status === 'published' && !value) {
                  return new Date()
                }
                return value
              },
            ],
          },
        },
        {
          name: 'createdAt',
          label: 'Entry Date',
          type: 'date',
          admin: {
            date: {
              pickerAppearance: 'dayAndTime',
            },
          },
          defaultValue: () => new Date(),
          hooks: {
            beforeChange: [
              ({ siblingData, value }) => {
                if (!siblingData.createdAt) {
                  return value
                }
                return siblingData.createdAt
              },
            ],
          },
        },
        {
          name: 'updatedAt',
          type: 'date',
          admin: {
            position: 'sidebar',
            hidden: true,
            readOnly: true,
            disableBulkEdit: false,
          },
          defaultValue: () => new Date(),
        },
        {
          name: 'expirationAt',
          label: 'Expiration Date',
          type: 'date',
          admin: {
            date: {
              pickerAppearance: 'dayAndTime',
            },
          },
          hooks: {},
        },
      ],
    },
    {
      name: 'authors',
      type: 'relationship',
      access: {
        create: () => false,
      },
      defaultValue: ({ user }) => {
        return user?.id
      },
      admin: {
        position: 'sidebar',
        allowEdit: false,
      },
      relationTo: 'users',
    },

    {
      type: 'tabs',
      tabs: [
        {
          fields: [
            {
              name: 'source',
              type: 'array',
              label: 'Internal Source',
              maxRows: 10,
              defaultValue: [],
              fields: [
                {
                  name: 'name',
                  label: 'Name',
                  type: 'text',
                  required: true,
                },
                {
                  name: 'url',
                  type: 'text',
                  label: 'URL',
                  required: true,
                },
                {
                  name: 'type',
                  type: 'select',
                  options: [
                    { label: 'Raw', value: 'raw' },
                    { label: 'Image', value: 'image' },
                    { label: 'Video', value: 'video' },
                  ],
                  defaultValue: 'raw',
                  required: true,
                },
              ],
            },
          ],
          label: 'Source',
        },
      ],
    },
  ],
  hooks: {
    // beforeRead: [initPopulateFields],
    // afterError: [
    //   ({ error }) => {
    //     console.log('error->', error)
    //   },
    // ],
    beforeChange: [logDataHook],
    afterChange: [revalidatePost],
    afterRead: [populateAuthors],
    afterDelete: [revalidateDelete],
    beforeValidate: [],
    beforeOperation: [
      async ({ operation, req }) => {
        // console.log('data->', data)
        // console.log('operation->', operation)
        // await req.payload.redis.client.set('tk0', 'test')
        // console.log('tk0->', await req.payload.redis.client.get('tk0'))
      },
    ],

    // refresh: [
    //   ({ args }) => {
    //     console.log('refresh->', args)
    //   },
    // ],
  },
  versions: {
    drafts: {
      // autosave: {
      //   interval: 1000, // We set this interval for optimal live preview
      // },
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
  endpoints: [
    {
      path: '/custom-select',
      method: 'get',
      handler: async (req: PayloadRequest) => {
        const { payload } = req
        // await addDataAndFileToRequest(req)
        const data = await payload.find({
          collection: 'categories',
          where: {
            // isActive: { equals: true },
          },
        })
        return Response.json({ message: 'success' })
      },
    },
  ],
}
