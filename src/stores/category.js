import {
  ref
} from 'vue'
import {
  defineStore
} from 'pinia'
import {
  getCategoryAPI
} from '@/apis/layout.js'
import {
  ElMessage
} from 'element-plus'

export const useCategoryStore = defineStore('category', () => {
  //  导航列表的数据管理
  const categoryList = ref([])
  const getCategoryList = async () => {

    const res = await getCategoryAPI()
    if (res.code === "1") {
      ElMessage.success("推荐表单获取成功！")
      categoryList.value = res.result
    } else {
      ElMessage.error("推荐表单获取失败！")
    }
  }
  return {
    getCategoryList,
    categoryList
  }
})
