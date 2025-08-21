<template>
          
<div class="row">
  <!-- Products Section -->
  <div class="col-md-8">
    <div class="card border-primary mb-3">
      <div class="card-header bg-success text-white">
        <span>Products</span> 
         <span class="float-end mt-1 m-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-search" viewBox="0 0 16 16">
  <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0"/>
</svg>
         </span>
        <input type="text" class="float-end w-50 text-success">
      </div> 
      

      <div class="card-body">
        <div class="row g-3 mt-3">
          <!-- Single Product -->
          <div class="col-md-4">
            <div class="card shadow-sm"> 
              <div class="card-body text-center">
                <img src="../../public/extra-pic/napa-500mg-tablet-1-strip.webp" width="100" alt="">
                <h6 class="card-title"> Napa 500mg  </h6> 
                <p class="text-muted">$10.00</p>
                <button class="btn btn-sm btn-success w-100">Add to Cart</button>
              </div>
            </div>
          </div>
          <!-- Repeat More Products -->
         <div class="col-md-4">
            <div class="card shadow-sm"> 
              <div class="card-body text-center">
                <img src="../../public/extra-pic/napa-extra.webp" width="100" alt="">
                <h6 class="card-title"> Napa Extra 500mg  </h6> 
                <p class="text-muted">$10.00</p>
                <button class="btn btn-sm btn-success w-100">Add to Cart</button>
              </div>
            </div>
          </div>
          <!-- More products ... -->
          <!-- Repeat More Products -->
          <div class="col-md-4">
            <div class="card shadow-sm"> 
              <div class="card-body text-center">
                <img src="../../public/extra-pic/4861715.png" width="100" alt="">
                <h6 class="card-title"> Napa 500mg  </h6> 
                <p class="text-muted">$10.00</p>
                <button class="btn btn-sm btn-success w-100">Add to Cart</button>
              </div>
            </div>
          </div>
          <!-- More products ... --> <!-- Single Product -->
          <div class="col-md-4">
            <div class="card shadow-sm"> 
              <div class="card-body text-center">
                <img src="../../public/extra-pic/4861715.png" width="100" alt="">
                <h6 class="card-title"> Napa 500mg  </h6> 
                <p class="text-muted">$10.00</p>
                <button class="btn btn-sm btn-success w-100">Add to Cart</button>
              </div>
            </div>
          </div>
          <!-- Repeat More Products -->
          <div class="col-md-4">
            <div class="card shadow-sm"> 
              <div class="card-body text-center">
                <img src="../../public/extra-pic/4861715.png" width="100" alt="">
                <h6 class="card-title"> Napa 500mg  </h6> 
                <p class="text-muted">$10.00</p>
                <button class="btn btn-sm btn-success w-100">Add to Cart</button>
              </div>
            </div>
          </div>
          <!-- More products ... -->
          <!-- Repeat More Products -->
           <div class="col-md-4">
            <div class="card shadow-sm"> 
              <div class="card-body text-center">
                <img src="../../public/extra-pic/4861715.png" width="100" alt="">
                <h6 class="card-title"> Napa 500mg  </h6> 
                <p class="text-muted">$10.00</p>
                <button class="btn btn-sm btn-success w-100">Add to Cart</button>
              </div>
            </div>
          </div>
          <!-- More products ... -->
        </div>
      </div>
    </div>
  </div>

  <!-- Cart Section -->
  <div class="col-md-4">
    <div class="card border-success mb-3">
      <div class="card-header bg-success text-white">Cart</div>
      <div class="card-body">
        <ul class="list-group mb-3 mt-3">
          <li class="list-group-item d-flex justify-content-between align-items-center">
            Product 1
            <span class="badge bg-success rounded-pill">$10</span>
          </li>
          <li class="list-group-item d-flex justify-content-between align-items-center">
            Product 2
            <span class="badge bg-success rounded-pill">$15</span>
          </li>
        </ul>
        <div class="d-flex justify-content-between">
          <strong>Total:</strong>
          <strong>$25</strong>
        </div>
        <button class="btn btn-success w-100 mt-3">Checkout</button>
      </div>
    </div>
  </div>
</div>

</template>

<script>
export default {

}
</script>

<style>

</style>