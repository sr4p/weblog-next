import { type CollectionConfig } from 'payload'
import {
  BlocksFeature,
  FixedToolbarFeature,
  HeadingFeature,
  HorizontalRuleFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

import { authenticated } from '../../access/authenticated'
import { authenticatedOrPublished } from '../../access/authenticatedOrPublished'
import { Banner } from '../../blocks/Banner/config'
import { Code } from '../../blocks/Code/config'
import { MediaBlock } from '../../blocks/MediaBlock/config'

import { populateAuthors } from './hooks/populateAuthors'
import { revalidateDelete, revalidatePost } from './hooks/revalidatePost'
import { logDataHook } from './hooks/logDataHook'

import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'
import { slugField } from '@/fields/slug'
import { validateCollectionModel } from './hooks/validateCollectionModel'
import { generatePreviewPath } from '@/utilities/generatePreviewPath'

export const Posts: CollectionConfig<'posts'> = {
  slug: 'posts',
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
    // defaultColumns: ['title', 'slug', 'updatedAt', 'groupCategories'],
    livePreview: {
      url: ({ data, req }) => {
        const path = generatePreviewPath({
          slug: typeof data?.slug === 'string' ? data.slug : '',
          collection: 'posts',
          req,
        })
        return path
      },
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: typeof data?.slug === 'string' ? data.slug : '',
        collection: 'posts',
        req,
      }),
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'shortName',
      type: 'text',
      label: 'Short Name',
      required: true,
    },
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
    },
    {
      name: 'body',
      label: 'Body',
      type: 'richText',
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [
            ...rootFeatures,
            HeadingFeature({ enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4'] }),
            BlocksFeature({ blocks: [Banner, Code, MediaBlock] }),
            FixedToolbarFeature(),
            InlineToolbarFeature(),
            HorizontalRuleFeature(),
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
      name: 'categories',
      type: 'relationship',
      admin: {
        hidden: true,
      },
      relationTo: 'categories',
      hasMany: true,
    },
    {
      type: 'tabs',
      tabs: [
        {
          fields: [
            {
              name: 'content',
              type: 'richText',
              editor: lexicalEditor({
                features: ({ rootFeatures }) => {
                  return [
                    ...rootFeatures,
                    HeadingFeature({ enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4'] }),
                    BlocksFeature({ blocks: [Banner, Code, MediaBlock] }),
                    FixedToolbarFeature(),
                    InlineToolbarFeature(),
                    HorizontalRuleFeature(),
                  ]
                },
              }),
              label: false,
              required: false,
            },
          ],
          label: 'Content',
        },
        {
          label: 'Date',
          fields: [
            {
              name: 'entryDate',
              type: 'date',
              label: 'Entry Date',
              admin: {
                date: {
                  pickerAppearance: 'dayAndTime',
                },
              },
              defaultValue: () => new Date(),
            },
            {
              name: 'autoPublishDate',
              type: 'date',
              label: 'Auto Publish Date',
              admin: {
                date: {
                  pickerAppearance: 'dayAndTime',
                },
                description: 'Date when this post should be automatically published',
              },
            },
            {
              name: 'expirationDate',
              type: 'date',
              label: 'Expiration Date',
              admin: {
                date: {
                  pickerAppearance: 'dayAndTime',
                },
                description: 'Date when this post should expire',
              },
            },
            {
              name: 'commentExpirationDate',
              type: 'date',
              label: 'Comment Expiration Date',
              admin: {
                date: {
                  pickerAppearance: 'dayAndTime',
                },
                description: 'Date when comments should be disabled',
              },
            },
          ],
        },
        {
          label: 'Categories content',
          fields: [
            {
              name: 'selectCategories',
              type: 'select',
              options: [],
              admin: {
                components: {
                  Field:
                    '@/collections/Posts/components/fields/select/categories/CategoriesSelect.server#CategoriesSelectServer',
                },
              },
            },
            // hooks: {
            //   afterChange: [
            //     ({ value }) => {
            //       console.log('value->', value)
            //       return value
            //     },
            //   ],
            //   beforeValidate: [
            //     ({ value }) => {
            //       console.log('value->', value)
            //       return value
            //     },
            //   ],
            // },
            // },
            // {
            //   name: 'categories',
            //   type: 'relationship',
            //   hasMany: true,
            //   relationTo: 'categories',
            //   custom: { name: 'ss' },
            //   admin: {},
            // },
            // {
            //   type: 'checkbox',
            //   name: 'categories',
            //   label: 'Categories',
            //   admin: {
            //     components: {
            //       Field: '@/collections/Posts/components/server/Field#CustomSelectFieldServer',
            //       Label: '@/collections/Posts/components/server/Field#CustomSelectFieldLabelServer',
            //     },
            //   },
            // },
            // {
            //   type: 'array',
            //   dbName: 'categories',
            //   name: 'categories',
            //   fields: [
            //     {
            //       type: 'select',
            //       name: 'category',
            //       options: [{ label: 'test', value: 'test' }],
            //     },
            //   ],
            // },
            // {
            //   dbName: 'categories',
            //   // name: 'primaryCategories',
            //   type: 'select',
            //   // label: 'Primary Categories',
            //   // hasMany: true,
            //   options: [{ label: 'test', value: 'test' }],
            //   // options: ({ req }) => {
            //   //   return [{ label: 'test', value: 'test' }]
            //   //   // try {
            //   //   //   const categoriesResult = await req.payload.find({
            //   //   //     collection: 'categories',
            //   //   //     where: {
            //   //   //       categoryType: {
            //   //   //         equals: 'primary',
            //   //   //       },
            //   //   //       isActive: {
            //   //   //         equals: true,
            //   //   //       },
            //   //   //     },
            //   //   //     sort: 'sortOrder',
            //   //   //     limit: 100,
            //   //   //   })
            //   //   //   return categoriesResult.docs.map((category: { title: any; id: any }) => ({
            //   //   //     label: category.title,
            //   //   //     value: category.id,
            //   //   //   }))
            //   //   // } catch (error) {
            //   //   //   console.error('Error loading primary categories:', error)
            //   //   //   return []
            //   //   // }
            //   // },
            //   // admin: {
            //   //   isClearable: true,
            //   //   description: 'เลือกหมวดหมู่หลักสำหรับโพสต์นี้',
            //   // },
            // },
            // {
            //   type: 'checkbox',
            //   name: 'isPrimary',
            //   label: 'Is Primary',
            //   defaultValue: true,
            // },
            // {
            //   type: 'checkbox',
            //   name: 'isSecondary',
            //   label: 'Is Secondary',
            //   defaultValue: true,
            // },
            // {
            //   name: 'secondaryCategories',
            //   type: 'relationship',
            //   label: 'Secondary Categories',
            //   relationTo: 'categories',
            //   hasMany: true,
            //   filterOptions: () => ({
            //     // categoryType: {
            //     //   equals: 'secondary',
            //     // },
            //     // isActive: {
            //     //   equals: true,
            //     // },
            //   }),
            //   admin: {
            //     description: 'เลือกหมวดหมู่รองสำหรับโพสต์นี้',
            //   },
            // },
            // {
            //   name: 'categories',
            //   hasMany: true,
            //   relationTo: 'categories',
            //   type: 'relationship',
            // },
            // This field is only used to populate the user data via the `populateUser` hook
            // This is because the `user` collection has access control locked to protect user privacy
            // GraphQL will also not return mutated user data that differs from the underlying schema
            {
              name: 'populatedCategories',
              access: {
                update: () => false,
              },
              admin: {
                disabled: true,
                readOnly: true,
              },
              fields: [
                {
                  name: 'id',
                  type: 'text',
                },
                {
                  name: 'name',
                  type: 'text',
                },
              ],
              type: 'group',
            },
            // {
            //   name: 'specialCategories',
            //   type: 'relationship',
            //   label: 'Special Categories',
            //   relationTo: 'categories',
            //   hasMany: true,
            //   filterOptions: () => ({
            //     categoryType: {
            //       equals: 'special',
            //     },
            //     isActive: {
            //       equals: true,
            //     },
            //   }),
            //   admin: {
            //     description: 'เลือกหมวดหมู่พิเศษสำหรับโพสต์นี้',
            //   },
            // },
            // {
            //   name: 'categories',
            //   type: 'relationship',
            //   // hasMany: true,
            //   relationTo: 'categories',
            //   // label: 'General Categories',
            //   // filterOptions: () => ({
            //   //   isActive: {
            //   //     equals: true,
            //   //   },
            //   // }),
            //   // admin: {
            //   //   position: 'sidebar',
            //   //   description: 'หมวดหมู่ทั่วไปเพิ่มเติม',
            //   // },
            // },
            // {
            //   type: 'text',
            //   name: 'categoryTitle',
            //   virtual: 'categories.title',
            // },
          ],
        },
        {
          label: 'Options',
          fields: [
            {
              name: 'author',
              type: 'select',
              label: 'Author',
              options: [
                { label: 'Pattrapohn Attawin', value: 'pattrapohn-attawin' },
                { label: 'Other Author', value: 'other-author' },
              ],
              defaultValue: 'pattrapohn-attawin',
            },
            {
              name: 'weblog',
              type: 'select',
              label: 'Weblog',
              options: [
                { label: 'news_2008', value: 'news_2008' },
                { label: 'general', value: 'general' },
                { label: 'tech', value: 'tech' },
              ],
              defaultValue: 'news_2008',
            },
            // {
            //   name: 'status',
            //   type: 'select',
            //   label: 'Status',
            //   options: [
            //     { label: 'Open', value: 'open' },
            //     { label: 'Closed', value: 'closed' },
            //     { label: 'Draft', value: 'draft' },
            //   ],
            //   defaultValue: 'open',
            // },
            {
              name: 'makeEntrySticky',
              type: 'checkbox',
              label: 'Make Entry Sticky',
            },
            {
              name: 'allowComments',
              type: 'checkbox',
              label: 'Allow Comments',
              defaultValue: true,
            },
            {
              name: 'dstActiveOnDateOfEntry',
              type: 'checkbox',
              label: 'DST Active on Date of Entry',
            },
          ],
        },
        {
          label: 'Tags',
          fields: [
            {
              name: 'customTags',
              type: 'textarea',
              label: 'Custom Tags',
              admin: {
                description: 'Enter tags separated by line breaks',
                placeholder:
                  'การศึกษาเมื่อสาย\nเต็อนพนาใจไร้ใน\nสุขภาพ\nความปลอดภัย\nการฟื้นฟูการฟื้นการ\nความปลอดภัย\nบราซิลที่ไม่การฟื้น\nเข้าร่วมการภาค\nเข้างหจาวยืช\nสาวุดข้าง\nคราบันุ้ที่',
              },
            },
            {
              name: 'searchAllSites',
              type: 'checkbox',
              label: 'Search All Sites',
            },
            {
              name: 'tagField',
              type: 'text',
              label: 'Tag Field',
              admin: {
                description:
                  'Use this field to freely enter tags for your entry. Separate each Tag with a line break.',
              },
            },
          ],
        },
        // {
        //   fields: [
        //     {
        //       name: 'relatedPosts',
        //       type: 'relationship',
        //       admin: {
        //         position: 'sidebar',
        //       },
        //       filterOptions: ({ id }) => {
        //         return {
        //           id: {
        //             not_in: [id],
        //           },
        //         }
        //       },
        //       hasMany: true,
        //       relationTo: 'posts',
        //     },
        //   ],
        //   label: 'Related',
        // },
        {
          name: 'meta',
          label: 'SEO',
          fields: [
            OverviewField({
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
              imagePath: 'meta.image',
            }),
            MetaTitleField({
              hasGenerateFn: true,
            }),
            MetaImageField({
              relationTo: 'media',
            }),

            MetaDescriptionField({}),
            PreviewField({
              // if the `generateUrl` function is configured
              hasGenerateFn: true,

              // field paths to match the target field for data
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
            }),
          ],
        },
      ],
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
          hooks: {},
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
          defaultValue: () => new Date(),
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
    // {
    //   name: 'groupXCategories',
    //   type: 'array',
    //   fields: [
    //     {
    //       name: 'category',
    //       type: 'select',
    //     },
    //   ],
    // },
    // {
    //   name: 'groupCategories',
    //   type: 'select',
    //   defaultValue: ({ req }) => {
    //     console.log(req)
    //   },
    //   options: [],
    //   admin: {
    //     position: 'sidebar',
    //   },
    // },

    // {
    //   name: 'categories',
    //   type: 'relationship',
    //   _sanitized: true,
    //   hidden: true,
    //   admin: {
    //     position: 'sidebar',
    //   },
    //   relationTo: 'categories',
    // },
    // {
    //   name: 'categories',
    //   type: 'select',
    //   admin: {
    //     position: 'sidebar',
    //   },
    //   options: [],
    //   hasMany: true,
    //   // relationTo: 'categories',
    // },
    // This field is only used to populate the user data via the `populateAuthors` hook
    // This is because the `user` collection has access control locked to protect user privacy
    // GraphQL will also not return mutated user data that differs from the underlying schema
    // {
    //   name: 'populatedAuthors',
    //   type: 'array',
    //   access: {
    //     update: () => false,
    //   },
    //   admin: {
    //     // disabled: true,
    //     readOnly: true,
    //   },
    //   fields: [
    //     {
    //       name: 'id',
    //       type: 'text',
    //     },
    //     {
    //       name: 'name',
    //       type: 'text',
    //     },
    //   ],
    // },
    ...slugField(),
  ],
  hooks: {
    // beforeRead: [initPopulateFields],
    // afterError: [
    //   ({ error }) => {
    //     console.log('error->', error)
    //   },
    // ],
    beforeChange: [logDataHook, validateCollectionModel],
    afterChange: [revalidatePost],
    afterRead: [populateAuthors],
    afterDelete: [revalidateDelete],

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
      handler: async (req: any) => {
        const { payload } = req
        // await addDataAndFileToRequest(req)
        const data = await payload.find({
          collection: 'categories',
          where: {
            // isActive: { equals: true },
          },
        })
        return Response.json({ message: 'success' })
        // return new Response(JSON.stringify(data), {
        //   headers: {
        //     'Content-Type': 'application/json',
        //   },
        // })
      },
    },
  ],
}
