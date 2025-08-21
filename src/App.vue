<template>

    <!-- ======= Header ======= -->
  <Header></Header>

  <!-- ======= Sidebar ======= -->
  <SideBar></SideBar>

  <main id="main" class="main">

     

      <router-view></router-view>
        
   


     

  </main> 

  <!-- ======= Footer ======= -->
  <Footer></Footer>

</template>
 


<script>

 import Header from './components/includes/Header.vue';
 import Footer from './components/includes/Footer.vue';
 import SideBar from './components/includes/SideBar.vue';

export default{
   components : {Header, Footer, SideBar }
}
 
</script>


<style scoped>
 
</style>