import type { CollectionBeforeReadHook } from 'payload'
import type { Category, User } from '@/payload-types'

/**
 * Hook สำหรับ initialize และ populate fields ก่อนการ read
 * ใช้สำหรับการ setup ค่าเริ่มต้นและ populate ข้อมูลที่เกี่ยวข้อง
 */
export const initPopulateFields: CollectionBeforeReadHook = async ({ doc, req }) => {
  // try {
  //   // ถ้ามี doc
  //   if (doc) {
  //     // Auto-populate categories ถ้ายังไม่ได้ populate
  //     if (doc.groupXCategories && Array.isArray(doc.groupXCategories)) {
  //       // ตรวจสอบว่า categories เป็น string IDs หรือ populated objects
  //       const needsPopulation = doc.groupXCategories.some(
  //         (cat: string | Category) => typeof cat === 'string',
  //       )
  //       if (needsPopulation) {
  //         try {
  //           const populatedCategories = await req.payload.find({
  //             collection: 'categories',
  //             where: {
  //               id: {
  //                 in: doc.groupXCategories.filter(
  //                   (cat: string | Category) => typeof cat === 'string',
  //                 ),
  //               },
  //             },
  //           })
  //           // สร้าง populated array ที่รวม objects ที่ populate แล้วและที่ยัง populate
  //           doc.groupXCategories = doc.groupXCategories.map((cat: string | Category) => {
  //             if (typeof cat === 'string') {
  //               return populatedCategories.docs.find((popCat: Category) => popCat.id === cat) || cat
  //             }
  //             return cat
  //           })
  //         } catch (error) {
  //           console.error('Error populating categories:', error)
  //           // ถ้า populate ไม่ได้ ก็ให้คง original values ไว้
  //         }
  //       }
  //     }
  //     // Populate authors ถ้าจำเป็น
  //     if (doc.authors && Array.isArray(doc.authors)) {
  //       const needsAuthorPopulation = doc.authors.some(
  //         (author: string | User) => typeof author === 'string',
  //       )
  //       if (needsAuthorPopulation) {
  //         try {
  //           const populatedAuthors = await req.payload.find({
  //             collection: 'users',
  //             where: {
  //               id: {
  //                 in: doc.authors.filter((author: string | User) => typeof author === 'string'),
  //               },
  //             },
  //           })
  //           // อัพเดท populatedAuthors field สำหรับ display
  //           doc.populatedAuthors = doc.authors.map((author: string | User) => {
  //             if (typeof author === 'string') {
  //               const populatedAuthor = populatedAuthors.docs.find(
  //                 (popAuthor: User) => popAuthor.id === author,
  //               )
  //               return populatedAuthor
  //                 ? {
  //                     id: populatedAuthor.id,
  //                     name: populatedAuthor.name || 'Unknown Author',
  //                   }
  //                 : {
  //                     id: author,
  //                     name: 'Unknown Author',
  //                   }
  //             }
  //             return {
  //               id: (author as User).id,
  //               name: (author as User).name || 'Unknown Author',
  //             }
  //           })
  //         } catch (error) {
  //           console.error('Error populating authors:', error)
  //         }
  //       }
  //     }
  //     // เพิ่ม metadata เกี่ยวกับการ populate
  //     doc._populatedAt = new Date().toISOString()
  //     doc._populatedBy = req.user?.id || 'system'
  //   }
  //   return doc
  // } catch (error) {
  //   console.error('Error in initPopulateFields hook:', error)
  //   // Return original doc ถ้าเกิดข้อผิดพลาด
  //   return doc
  // }
}

/**
 * Utility function สำหรับตรวจสอบว่า field ต้องการ populate หรือไม่
 */
export const needsPopulation = (field: unknown): boolean => {
  if (!field) return false

  if (Array.isArray(field)) {
    return field.some((item) => typeof item === 'string')
  }

  return typeof field === 'string'
}

/**
 * Utility function สำหรับ populate relationship field
 */
export const populateRelationshipField = async (
  fieldValue: unknown,
  collection: string,
  req: {
    payload: {
      find: (params: {
        collection: string
        where: { id: { in: string[] } }
      }) => Promise<{ docs: unknown[] }>
    }
  },
): Promise<unknown> => {
  if (!needsPopulation(fieldValue)) {
    return fieldValue
  }

  try {
    const ids = Array.isArray(fieldValue)
      ? (fieldValue.filter((item) => typeof item === 'string') as string[])
      : [fieldValue as string]

    if (ids.length === 0) return fieldValue

    const result = await req.payload.find({
      collection,
      where: {
        id: { in: ids },
      },
    })

    // if (Array.isArray(fieldValue)) {
    //   return fieldValue.map((item) => {
    //     if (typeof item === 'string') {
    //       return result.docs.find((doc: { id: string }) => doc.id === item) || item
    //     }
    //     return item
    //   })
    // }

    return result.docs[0] || fieldValue
  } catch (error) {
    console.error(`Error populating ${collection}:`, error)
    return fieldValue
  }
}
