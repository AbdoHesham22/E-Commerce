const API_URL = 'https://e-commerce-9c188-default-rtdb.firebaseio.com/';

export async function getFlashSales() {
   try {
      const res = await fetch(`${API_URL}flashSales.json`);

      const data = await res.json();
      return data;
   } catch {
      throw Error('Failed getting products');
   }
}

export async function getBestSelling() {
   try {
      const res = await fetch(`${API_URL}bestSelling.json`);

      const data = await res.json();
      return data;
   } catch {
      throw Error('Failed getting bestSelling');
   }
}

export async function getProducts() {
   try {
      const res = await fetch(`${API_URL}products.json`);

      const data = await res.json();
      return data;
   } catch {
      throw Error('Failed getting products');
   }
}

export async function getProduct({ id, category }) {
   try {
      const res = await fetch(`${API_URL}${category}/${id}.json`);

      const data = await res.json();
      return data;
   } catch {
      throw Error('Failed getting bestSelling');
   }
}

export async function addToCart({ userId, product }) {
   try {
      const response = await fetch(`${API_URL}Card/${userId}.json`, {
         method: 'POST',
         headers: {
            'Content-Type': 'application/json',
         },
         body: JSON.stringify(product),
      });

      const data = await response.json();
      return data;
   } catch (err) {
      throw new Error('Error adding to cart:');
   }
}

export async function addAllToCart({ userId, products }) {
   try {
      const promises = products.map((product) => {
         return fetch(`${API_URL}Card/${userId}.json`, {
            method: 'POST',
            headers: {
               'Content-Type': 'application/json',
            },
            body: JSON.stringify(product),
         });
      });

      const resposes = await Promise.all(promises);

      const data = await Promise.all(resposes.map((res) => res.json));

      return data;
   } catch (err) {
      throw new Error('Error adding to cart:');
   }
}

//////// GET ALL USER PRODUCTS FROM CART //////////

export async function getCart(userId) {
   try {
      const response = await fetch(`${API_URL}Card/${userId}.json`);

      const data = await response.json();
      if (!data) return [];

      const dataArray = Object.entries(data)
         .filter(([_, value]) => value !== null)
         .map(([firebaseCardId, item]) => ({
            ...item,
            firebaseCardId,
         }));
      return dataArray;
   } catch (err) {
      throw new Error('Error adding to cart:');
   }
}

//////// DELETE USER PRODUCT FROM CART //////////

export async function deleteCartItem({ userId, firebaseCardId }) {
   try {
      await fetch(`${API_URL}Card/${userId}/${firebaseCardId}.json`, {
         method: 'DELETE',
      });
   } catch (err) {
      throw new Error('Error deleting item:');
   }
}

//////// DELETE USER PRODUCTS FROM CART //////////

export async function deleteCartItems({ userId }) {
   try {
      await fetch(`${API_URL}Card/${userId}.json`, {
         method: 'DELETE',
      });
   } catch (err) {
      throw new Error('Error deleting items:');
   }
}

//////// ADDING PRODUCTS TO WISHLIST //////////

export async function addToWishlist({ userId, product }) {
   try {
      const response = await fetch(`${API_URL}wishlist/${userId}.json`, {
         method: 'POST',
         headers: {
            'Content-Type': 'application/json',
         },
         body: JSON.stringify(product),
      });

      const data = await response.json();
      return data;
   } catch (err) {
      throw new Error('Error adding to wishlist:');
   }
}

//////// get PRODUCTS FROM WISHLIST //////////

export async function getWishlist(userId) {
   try {
      const response = await fetch(`${API_URL}wishlist/${userId}.json`);

      const data = await response.json();

      if (!data) return [];

      const dataArray = Object.entries(data)
         .filter(([_, value]) => value !== null)
         .map(([firebaseId, item]) => ({
            ...item,
            firebaseId,
         }));
      return dataArray;
   } catch (err) {
      throw new Error('Error getting wishlist:');
   }
}

//////// DELETING PRODUCTS FROM WISHLIST //////////

export async function deleteWishlistItem({ userId, firebaseId }) {
   try {
      await fetch(`${API_URL}wishlist/${userId}/${firebaseId}.json`, {
         method: 'DELETE',
      });
   } catch (err) {
      throw new Error('Error deleting item:');
   }
}

/////////// ADD TO ORDERS  /////////////////////
export async function addToOrders({ userId, order }) {
   try {
      const response = await fetch(`${API_URL}orders/${userId}.json`, {
         method: 'POST',
         headers: {
            'Content-Type': 'application/json',
         },
         body: JSON.stringify(order),
      });

      const data = await response.json();
      return data;
   } catch (err) {
      throw new Error('Order failed. Please try again');
   }
}

/////////// GET DATA FROM ORDERS  //////////////////

export async function getOrders(userId) {
   try {
      const response = await fetch(`${API_URL}orders/${userId}.json`);

      const data = await response.json();

      if (!data) return [];

      const dataArray = Object.entries(data)
         .filter(([_, value]) => value !== null)
         .map(([_, item]) => ({
            ...item,
         }));

      return dataArray;
   } catch (err) {
      throw new Error('Error adding to cart:');
   }
}
