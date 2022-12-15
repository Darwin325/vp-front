<template>
    <div>
      <b-progress :max="max">
        <b-progress-bar :value=value></b-progress-bar>
      </b-progress>
    </div>
  </template>
  
  <script>
  export default {
    name: 'ProgressBar',
    data() {
      return {
        
        max: 100
      }
    },
    props:{
      value:{
      default: 0,
      type: Number
    }
  },
}
  </script>
  
  
  <style scoped>
    .form-group{
      margin-bottom: 0;
    }
    .progress{
      background-color: #FF9900;
      height: 0.8rem;
      cursor: po;
    }
    .progress-bar{
      border-radius: 6px;
      background-color: #5D5FEF;
    }
  </style>