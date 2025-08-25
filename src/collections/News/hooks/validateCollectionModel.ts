import { Post } from '@/payload-types'
import type { CollectionBeforeChangeHook } from 'payload'

/**
 * Hook สำหรับ log ข้อมูลหลังจาก submit และก่อนบันทึกลง database
 * ใช้สำหรับติดตามการเปลี่ยนแปลงข้อมูลและ debugging
 */
export const validateCollectionModel: CollectionBeforeChangeHook = async ({
  data,
  req,
  operation,
  originalDoc,
  context,
  collection,
}) => {
  const form: Partial<Post> = {
    ...data,
    categories: data.selectCategories,
  }
  delete form['selectCategories']
  console.log('form->', form)
  return form
}

/*
{
  createdAt: '2025-08-15T09:24:03.571Z',
  updatedAt: '2025-08-15T09:24:03.571Z',
  title: 'tktktktkktktkt-asdx',
  shortName: 'sdsd',
  entryUrl: 'TK-002222000000001',
  isRedirect: true,
  summary: 'dfsdfsdfdsfdsf',
  categories: '6883033ca3b52df0158df4ee',
  content: {
    root: {
      children: [Array],
      direction: 'ltr',
      format: '',
      indent: 0,
      type: 'root',
      version: 1
    }
  },
  entryDate: '2025-08-15T09:19:30.964Z',
  autoPublishDate: '2025-08-13T17:00:00.000Z',
  expirationDate: '2025-08-29T17:00:00.000Z',
  commentExpirationDate: '2025-08-28T17:00:00.000Z',
  populatedCategories: {},
  author: 'pattrapohn-attawin',
  weblog: 'general',
  status: 'open',
  allowComments: true,
  customTags: 'การศึกษาเมื่อสาย\\nเต็อนพนาใจไร้ใน\\nสุขภาพ\\nความปลอดภัย\\nการฟื้นฟูการฟื้นการ\\nความปลอดภัย\\nบราซิลที่ไม่การฟื้น\\nเข้าร่วมการภาค\\nเข้างหจาวยืช\\nสาวุดข้าง\\nคราบันุ้ที่',
  searchAllSites: true,
  tagField: 'test',
  meta: {
    title: 'tktktktkktktkt-asdx | Payload Website Template',
    image: '689efca212fed486a7302965',
    description: "lkdmdfgkdglkdjlkfdgjlkkwelk[pwer[weor]eqrtqoeprkt qpoekv'kerqqtvklrmtkvjqe'tjeqklrtjvklqejtlkewermlfmvlkfv;emf;lvemqlk;rmlkvqmtvlkqwemtlkvmetlkmw"
  },
  publishedAt: '2025-08-13T17:00:00.000Z',
  populatedAuthors: [],
  slug: 'tktktktkktktkt-asdx',
  slugLock: true,
  _status: 'published',
  id: '689efcb312fed486a730297b'
}
*/
