import type { FieldHook } from 'payload'

/**
 * Hook สำหรับตรวจสอบและแปลง categories ให้เป็น array
 * แก้ปัญหาการบันทึกเป็น string แทน array
 */
export const validateCategoriesArray: FieldHook = ({ value, operation }) => {
  console.log(`[${operation}] validateCategoriesArray:`, {
    value,
    type: typeof value,
    isArray: Array.isArray(value),
  })

  // ถ้าเป็น null, undefined หรือ empty string ให้คืน empty array
  if (!value) {
    return []
  }

  // ถ้าเป็น string ให้แปลงเป็น array
  if (typeof value === 'string') {
    // ถ้าเป็น JSON string ลองแปลง
    try {
      const parsed = JSON.parse(value)
      if (Array.isArray(parsed)) {
        return parsed
      }
      // ถ้าไม่ใช่ array ให้ใส่ในรูป array
      return [value]
    } catch {
      // ถ้า parse ไม่ได้ให้ใส่ string ลงใน array
      return [value]
    }
  }

  // ถ้าเป็น array อยู่แล้ว ให้ filter เฉพาะค่าที่ไม่ empty
  if (Array.isArray(value)) {
    return value.filter((item) => item !== null && item !== undefined && item !== '')
  }

  // กรณีอื่นๆ ให้ใส่ค่าลงใน array
  return [value]
}

/**
 * Hook สำหรับ log การเปลี่ยนแปลงของ categories
 */
export const logCategoriesChange: FieldHook = ({ value, previousValue, operation }) => {
  console.log(`[${operation}] Categories changed:`, {
    previous: previousValue,
    current: value,
    previousType: typeof previousValue,
    currentType: typeof value,
    previousIsArray: Array.isArray(previousValue),
    currentIsArray: Array.isArray(value),
  })

  return value
}
