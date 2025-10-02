import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useProductsStore = defineStore('products',  {
   state: () => {
       const products = [
        {
            name: 'Xiaomi Poco F7',
            price: 54000,
            description: 'The best phone',
            long_description: 'The best phone',
            image: '/images/poco.jpg',
            brand: 'Xiaomi',
            quantity: 3
        },
        {
            name: 'Iphone 15',
            price: 130000,
            description: 'Regular Apple knockoff',
            long_description: 'Quality camera',
            image: '/images/iphone.jpg',
            brand: 'Apple',
            quantity: 5
        },
        {
            name: 'Samsung S23',
            price: 90000,
            description: 'The best phone in the market',
            long_description: 'x5 optical zoom',
            image: '/images/s23.jpg',
            brand: 'Samsung',
            quantity: 23
        },
        {
            name: 'Infinix',
            price: 30000,
            description: 'The best budget phone',
            long_description: '16GB RAM 256GB storage',
            image: '/images/infinix.jpg',
            brand: 'Infinix',
            quantity: 5
        },
       ]
       const selectedProduct = ref(null)

       return{
           products,
           selectedProduct
       }
   },
   actions:{
       updateSelectedProduct (payload) {
           this.selectedProduct = payload
       },
   },
   persist: true,
})
