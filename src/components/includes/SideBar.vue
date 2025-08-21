<template>
    <aside id="sidebar" class="sidebar">

    <ul class="sidebar-nav" id="sidebar-nav">

      <li class="nav-item">
        <router-link to="/" class="nav-link " >
          <i class="bi bi-grid"></i>
          <span>Pos / Sale</span>
         </router-link>
      </li><!-- End Dashboard Nav -->



       <li class="nav-item">
          <a class="nav-link collapsed" data-bs-target="#product-nav" data-bs-toggle="collapse" href="#">
            <i class="bi bi-menu-button-wide"></i><span>Product Management</span><i class="bi bi-chevron-down ms-auto"></i>
          </a>
          <ul id="product-nav" class="nav-content collapse " data-bs-parent="#sidebar-nav">
            <li>
              <router-link to="/product-add">
                <i class="bi bi-circle"></i><span>Product Add</span>
              </router-link> 
            </li>
            <li>
              <router-link to="product-list">
                <i class="bi bi-circle"></i><span>Product List</span>
              </router-link>
          </li>  
        </ul>
      </li><!-- End Components Nav --> 
      
 <li class="nav-item">
          <a class="nav-link collapsed" data-bs-target="#stock-nav" data-bs-toggle="collapse" href="#">
            <i class="bi bi-menu-button-wide"></i><span>Stock Management</span><i class="bi bi-chevron-down ms-auto"></i>
          </a>
          <ul id="stock-nav" class="nav-content collapse " data-bs-parent="#sidebar-nav">
            <li>
              <router-link to="stock-add">
                <i class="bi bi-circle"></i><span>Stock Add</span>
              </router-link>
            </li>
            <li>
              <router-link to="stock-list">
                <i class="bi bi-circle"></i><span>Stock List</span>
              </router-link>
          </li>  
        </ul>
      </li><!-- End Components Nav --> 

    <li class="nav-item">
          <a class="nav-link collapsed" data-bs-target="#report-nav" data-bs-toggle="collapse" href="#">
            <i class="bi bi-menu-button-wide"></i><span>Reports </span><i class="bi bi-chevron-down ms-auto"></i>
          </a>
          <ul id="report-nav" class="nav-content collapse " data-bs-parent="#sidebar-nav">
            <li>
              <a href="components-alerts.html">
                <i class="bi bi-circle"></i><span>Daily Sale Report</span>
              </a>
            </li>
            <li>
              <a href="components-accordion.html">
                <i class="bi bi-circle"></i><span>Stock Report</span>
              </a>
          </li>  
        </ul>
      </li><!-- End Components Nav --> 

    </ul>

  </aside><!-- End Sidebar-->
</template>

<script>
export default {

}
</script>

<style>

</style>