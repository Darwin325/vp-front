import { module } from './../path'
const base =  module.concat('/licenses')
const paths = {
  licenses: base
  , license: base.concat('/:id')
  , licenseManagement: base.concat('/:id/ticket-management/:management')
}

export { paths }