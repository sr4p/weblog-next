import type { CollectionBeforeChangeHook } from 'payload'

/**
 * Hook สำหรับ log ข้อมูลหลังจาก submit และก่อนบันทึกลง database
 * ใช้สำหรับติดตามการเปลี่ยนแปลงข้อมูลและ debugging
 */
export const logDataHook: CollectionBeforeChangeHook = async ({
  data,
  req,
  operation,
  originalDoc,
  context,
  collection,
}) => {
  // console.log('operation=', operation)
  // // ข้อมูลที่จะ log
  // console.log('context=', context)
  // console.log('originalDoc=', originalDoc)
  // console.log('data=', data)
  const logData = {
    timestamp: new Date().toISOString(),
    operation, // 'create', 'update', 'delete'
    userId: req.user?.id || 'anonymous',
    userEmail: req.user?.email || 'unknown',
    collectionSlug: 'posts',
    documentId: data?.id || 'new',
    fields: {
      title: data?.title,
      status: data?._status,
      publishedAt: data?.publishedAt,
      categories: data?.categories,
      customTags: data?.customTags,
      entryDate: data?.entryDate,
      autoPublishDate: data?.autoPublishDate,
      expirationDate: data?.expirationDate,
      commentExpirationDate: data?.commentExpirationDate,
      author: data?.author,
      weblog: data?.weblog,
      makeEntrySticky: data?.makeEntrySticky,
      allowComments: data?.allowComments,
      isRedirect: data?.isRedirect,
    },
    metadata: {
      userAgent: req.headers?.get('user-agent') || 'unknown',
      ip: req.headers?.get('x-forwarded-for') || req.headers?.get('x-real-ip') || 'unknown',
      referer: req.headers?.get('referer') || 'unknown',
    },
  }

  // Log ข้อมูลไป console (สำหรับ development)
  if (process.env.NODE_ENV === 'development') {
    // console.log('🔍 [POST DATA LOG]', JSON.stringify(logData, null, 2))
  }

  // สำหรับ production อาจจะส่งไป external logging service
  if (process.env.NODE_ENV === 'production') {
    try {
      // ตัวอย่าง: ส่งไป external logging service
      // await fetch('https://your-logging-service.com/api/logs', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(logData)
      // })

      // หรือบันทึกใน database log table
      // await req.payload.create({
      //   collection: 'audit-logs',
      //   data: logData
      // })

      console.log('📊 [AUDIT LOG]', logData.timestamp, logData.operation, logData.documentId)
    } catch (error) {
      console.error('❌ [LOG ERROR]', error)
    }
  }

  // Hook ต้อง return data เดิมหรือ modified data
  // console.log('modified data->', data)
  // data.custom = 'sub-news'

  // console.log(form)
  // const form: any = {
  //   ...data,
  //   categories: data.selectCategories,
  // }
  // delete form['selectCategories']
  // return {}
  // throw new Error('test')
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
