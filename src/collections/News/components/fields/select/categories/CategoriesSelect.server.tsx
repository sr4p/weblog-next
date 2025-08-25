import React from 'react'
import { SelectFieldServerComponent } from 'payload'
import { CategoriesSelectClient } from './CategoriesSelect.client'

export const CategoriesSelectServer: SelectFieldServerComponent = async ({
  path,
  payload,
  clientField,
  siblingData,
  collectionSlug,
}) => {
  const categoriesList = await payload.find({
    collection: 'categories',
    where: {
      site: { equals: collectionSlug },
    },
    sort: 'sortOrder',
    limit: 200,
  })

  // console.log('redis->', await payload.redis.client.get('test'))
  // console.log('solr->', await payload.solr.getSolrClient('news').ping())

  return (
    <CategoriesSelectClient
      siblingData={siblingData}
      field={clientField}
      categories={categoriesList.docs}
      path={path}
    />
  )
}
