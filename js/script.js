const products = [
 {id:1,name:"Velvet Berry Cake",category:"cakes",desc:"Soft vanilla sponge, berry compote and silky cream.",price:2450,img:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=700&q=85",tag:"Bestseller"},
 {id:2,name:"Midnight Chocolate",category:"cakes",desc:"Deep cocoa layers with a glossy chocolate finish.",price:2850,img:"https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=700&q=85",tag:"Rich & dreamy"},
 {id:3,name:"Rose Garden Cupcake",category:"cupcakes",desc:"Fluffy vanilla cupcake with rose-kissed frosting.",price:380,img:"https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=700&q=85",tag:"Customer love"},
 {id:4,name:"Classic Glazed Donut",category:"donuts",desc:"Pillowy, golden and finished with a sweet glaze.",price:220,img:"assets/donut-illustration.svg",tag:"Fresh today"},
 {id:5,name:"Butter Cookie Box",category:"cookies",desc:"Crisp edges, buttery centres and a hint of vanilla.",price:650,img:"https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=700&q=85",tag:"Tea-time pick"},
 {id:6,name:"Country Sourdough",category:"bread",desc:"Slow-fermented loaf with a golden, crackly crust.",price:580,img:"https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=700&q=85",tag:"Oven fresh"},
 {id:7,name:"Strawberry Danish",category:"pastries",desc:"Flaky pastry with vanilla cream and fresh berries.",price:420,img:"https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=700&q=85",tag:"A little fancy"},
 {id:8,name:"Almond Croissant",category:"croissants",desc:"Buttery layers, toasted almonds and sweet filling.",price:390,img:"https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=700&q=85",tag:"French favourite"},
 {id:9,name:"Blueberry Muffin",category:"muffins",desc:"A tender golden muffin bursting with blueberries.",price:310,img:"https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&w=700&q=85",tag:"Morning joy"},
 {id:10,name:"Caramel Celebration",category:"cakes",desc:"Vanilla sponge, salted caramel and toasted crunch.",price:3200,img:"https://images.unsplash.com/photo-1542826438-bd32f43d626f?auto=format&fit=crop&w=700&q=85",tag:"Made to order"},
 {id:11,name:"Pink Sprinkle Cupcake",category:"cupcakes",desc:"A sweet vanilla treat with a cloud of buttercream.",price:360,img:"https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=700&q=85",tag:"Pretty & sweet"},
 {id:12,name:"Cinnamon Sugar Donut",category:"donuts",desc:"Warm spice, soft dough and a cinnamon sugar coat.",price:240,img:"https://images.unsplash.com/photo-1533910534207-90f31029a78e?auto=format&fit=crop&w=700&q=85",tag:"Weekend treat"}
];
const money = n => "Rs. " + Number(n).toLocaleString("en-PK");
let cart = [];
try {
  const savedCart = JSON.parse(localStorage.getItem("sweetCrumbsCart") || "[]");
  cart = Array.isArray(savedCart) ? savedCart.filter(item => item && Number.isInteger(item.id) && Number.isInteger(item.qty) && item.qty > 0) : [];
} catch (error) {
  cart = [];
}
const toast = new bootstrap.Toast(document.getElementById("bakeryToast"), {delay:2600});
function notify(message){$("#toastMessage").text(message);toast.show();}
function saveCart(){localStorage.setItem("sweetCrumbsCart",JSON.stringify(cart));renderCart();}
function renderProducts(filter="all"){
 const list=products.filter(p=>filter==="all"||p.category===filter);
 $("#productGrid").html(list.map(p=>`<div class="col-6 col-lg-3 col-md-4"><article class="product-card"><div class="product-image"><img src="${p.img}" alt="${p.name}" loading="lazy"><span class="product-tag">${p.tag}</span><div class="product-actions"><button class="round-action details-btn" data-id="${p.id}" aria-label="View ${p.name} details"><i class="bi bi-eye"></i></button><button class="round-action quick-add" data-id="${p.id}" aria-label="Add ${p.name} to cart"><i class="bi bi-bag-plus"></i></button></div></div><div class="product-info"><h3>${p.name}</h3><p>${p.desc}</p><div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-btn add-product" data-id="${p.id}">Add to cart +</button></div></div></article></div>`).join(""));
}
function renderCart(){
 const count=cart.reduce((sum,item)=>sum+item.qty,0);$("#cartCount").text(count);$("#checkoutBtn").prop("disabled",cart.length===0);
 if(!cart.length){$("#cartItems").html('<div class="empty-cart"><i class="bi bi-bag-heart"></i><p>Your basket is waiting for something sweet.</p></div>');$("#cartSubtotal").text(money(0));return;}
 let subtotal=0;
 $("#cartItems").html(cart.map(item=>{const p=products.find(x=>x.id===item.id);if(!p)return "";subtotal+=p.price*item.qty;return `<div class="cart-row"><img src="${p.img}" alt="${p.name}"><div><h6>${p.name}</h6><small>${money(p.price)} each</small><div class="qty-control"><button class="qty-change" data-id="${p.id}" data-delta="-1" aria-label="Decrease quantity">−</button><span>${item.qty}</span><button class="qty-change" data-id="${p.id}" data-delta="1" aria-label="Increase quantity">+</button></div></div><button class="remove-item" data-id="${p.id}" aria-label="Remove ${p.name}"><i class="bi bi-trash3"></i></button></div>`}).join(""));
 $("#cartSubtotal").text(money(subtotal));
}
function addToCart(id){const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});saveCart();const p=products.find(x=>x.id===id);notify(`${p.name} added to your basket!`);}
$(function(){
 // Keep the layout tidy if a remote image is temporarily unavailable.
 $(document).on("error", "img", function(){
   if (this.dataset.fallbackApplied) return;
   this.dataset.fallbackApplied = "true";
   this.src = "assets/donut-illustration.svg";
   this.style.objectFit = "cover";
 });
 renderProducts();renderCart();$("#year").text(new Date().getFullYear());
 $("#productFilters").on("click",".filter-btn",function(){$(".filter-btn").removeClass("active");$(this).addClass("active");renderProducts($(this).data("filter"));});
 $("#productGrid").on("click",".add-product, .quick-add",function(){addToCart(Number($(this).data("id")));});
 $("#productGrid").on("click",".details-btn",function(){const p=products.find(x=>x.id===Number($(this).data("id")));$("#modalContent").html(`<img class="modal-product-img" src="${p.img}" alt="${p.name}"><span class="eyebrow">${p.category.toUpperCase()}</span><h3 class="modal-product-title">${p.name}</h3><p class="modal-product-desc">${p.desc} Prepared in small batches with carefully selected ingredients. Please contact us for allergy information and custom requests.</p><div class="d-flex justify-content-between align-items-center mt-4"><strong class="price">${money(p.price)}</strong><button class="btn btn-brown modal-add" data-id="${p.id}">Add to cart</button></div>`);bootstrap.Modal.getOrCreateInstance(document.getElementById("productModal")).show();});
 $("#modalContent").on("click",".modal-add",function(){addToCart(Number($(this).data("id")));bootstrap.Modal.getInstance(document.getElementById("productModal")).hide();});
 $("#cartItems").on("click",".qty-change",function(){const id=Number($(this).data("id")),delta=Number($(this).data("delta")),item=cart.find(x=>x.id===id);if(item){item.qty+=delta;if(item.qty<=0)cart=cart.filter(x=>x.id!==id);saveCart();}});
 $("#cartItems").on("click",".remove-item",function(){cart=cart.filter(x=>x.id!==Number($(this).data("id")));saveCart();notify("Item removed from your basket.");});
 $("#checkoutBtn").on("click",function(){if(!cart.length)return;cart=[];saveCart();bootstrap.Offcanvas.getInstance(document.getElementById("cartPanel")).hide();notify("Thank you! Your demo order has been placed.");});
 $(".gallery-item").on("click",function(){$("#lightboxImage").attr("src",$(this).data("full"));bootstrap.Modal.getOrCreateInstance(document.getElementById("lightbox")).show();});
 $("#contactForm").on("submit",function(e){e.preventDefault();if(!this.checkValidity()){this.reportValidity();return;}notify("Thanks for reaching out! Your message is ready for our team.");this.reset();});
 const reviews=[{name:"Ayesha Khan",meta:"A very happy customer",text:"The most beautiful cake and it tasted even better than it looked. Everyone asked where it was from!",photo:"https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&h=120&fit=crop&crop=faces"},{name:"Hamza Ali",meta:"Weekend regular",text:"The almond croissants are heavenly. You can tell everything is made with care — this place is a gem.",photo:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop&crop=faces"},{name:"Mariam Noor",meta:"Custom cake customer",text:"They brought my birthday cake idea to life so beautifully. It was the highlight of the celebration!",photo:"https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&h=120&fit=crop&crop=faces"}];let reviewIndex=0;
 function showReview(){const r=reviews[reviewIndex];$("#reviewName").text(r.name);$("#reviewMeta").text(r.meta);$("#reviewText").text(r.text);$("#reviewPhoto").attr("src",r.photo);$("#reviewProgress").css("width",((reviewIndex+1)/reviews.length*100)+"%");}
 $("#reviewNext").on("click",function(){reviewIndex=(reviewIndex+1)%reviews.length;showReview();});$("#reviewPrev").on("click",function(){reviewIndex=(reviewIndex+reviews.length-1)%reviews.length;showReview();});
 let reviewTimer=setInterval(()=>{$("#reviewNext").trigger("click");},6500);$(".review-card").on("mouseenter",()=>clearInterval(reviewTimer)).on("mouseleave",()=>reviewTimer=setInterval(()=>$("#reviewNext").trigger("click"),6500));
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}}),{threshold:.12});document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
 $(window).on("scroll",function(){$("#backTop").toggleClass("show",window.scrollY>500);});
 $("#backTop").on("click",()=>window.scrollTo({top:0,behavior:"smooth"}));
 $(".navbar-nav .nav-link").on("click",function(){$("#mainNav").collapse("hide");});
});
