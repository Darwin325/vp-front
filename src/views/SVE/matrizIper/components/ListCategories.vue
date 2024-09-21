<template>
  <div class="sidebar-category">
    <div class="header">
      <div class="content-input">
        <img src="@/assets/images/icons/icon-matriz-iper/search.png" alt="">
        <input type="text" placeholder="Buscar categoría o actividad..." />
      </div>
    </div>
    <div class="body">
      <Category />
    </div>
  </div>
</template>

<script>
import Category from './Category.vue';
  export default {
    components: {
      Category
    }
  }
</script>

<style lang="scss" scoped>
.sidebar-category {
  height: 600px;
  width: 100%;
}
.sidebar-category .header {
  background-color: #ECEFF1;
  padding: 12px 8px 8px 8px;
}
.content-input {
  display: flex;
  align-items: center;
  background-color: white;
  border-radius: 22px;
  border: 1px solid #B0BEC5;
  padding: 8px 12px 8px 12px;
  height: 32px;
  input {
    border: none;
    outline: none;
    width: 100%;
    font-size: 16px;
  }
  input::placeholder {
    color: #9E9E9E;
  }
  input:focus {
    border: none;
    outline: none;
  }

  input:focus::placeholder { 
    color: transparent;
  }
}
.sidebar-category .body {
  height: 550px;
  width: 100%;
  overflow-y: auto;
  padding-top: 10px;
}
</style>