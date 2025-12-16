import type { Product, CartItem, User } from './types';

// Reactive state using Svelte 5 runes in .svelte.ts file
function createCartStore() {
	let items = $state<CartItem[]>([]);
	
	// Load from localStorage on init
	if (typeof window !== 'undefined') {
		const saved = localStorage.getItem('flivo-cart');
		if (saved) {
			try {
				items = JSON.parse(saved);
			} catch {
				items = [];
			}
		}
	}
	
	function save() {
		if (typeof window !== 'undefined') {
			localStorage.setItem('flivo-cart', JSON.stringify(items));
		}
	}
	
	return {
		get items() { return items; },
		
		get totalItems() {
			return items.reduce((sum, item) => sum + item.quantity, 0);
		},
		
		get subtotal() {
			return items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
		},
		
		get isEmpty() {
			return items.length === 0;
		},
		
		addItem(product: Product, quantity: number = 1) {
			const existingIndex = items.findIndex(item => item.product.id === product.id);
			
			if (existingIndex >= 0) {
				items[existingIndex].quantity += quantity;
			} else {
				items.push({ product, quantity });
			}
			save();
		},
		
		removeItem(productId: string) {
			const index = items.findIndex(item => item.product.id === productId);
			if (index >= 0) {
				items.splice(index, 1);
			}
			save();
		},
		
		updateQuantity(productId: string, quantity: number) {
			const item = items.find(item => item.product.id === productId);
			if (item) {
				if (quantity <= 0) {
					this.removeItem(productId);
				} else {
					item.quantity = quantity;
				}
			}
			save();
		},
		
		clearCart() {
			items = [];
			save();
		}
	};
}

function createUserStore() {
	let user = $state<User | null>(null);
	let isAuthenticated = $state(false);
	
	return {
		get user() { return user; },
		get isAuthenticated() { return isAuthenticated; },
		
		login(userData: User) {
			user = userData;
			isAuthenticated = true;
		},
		
		logout() {
			user = null;
			isAuthenticated = false;
		},
		
		updateUser(updates: Partial<User>) {
			if (user) {
				user = { ...user, ...updates };
			}
		}
	};
}

function createUIStore() {
	let mobileMenuOpen = $state(false);
	let cartDrawerOpen = $state(false);
	let searchOpen = $state(false);
	let newsletterModalOpen = $state(false);
	
	return {
		get mobileMenuOpen() { return mobileMenuOpen; },
		get cartDrawerOpen() { return cartDrawerOpen; },
		get searchOpen() { return searchOpen; },
		get newsletterModalOpen() { return newsletterModalOpen; },
		
		toggleMobileMenu() { mobileMenuOpen = !mobileMenuOpen; },
		closeMobileMenu() { mobileMenuOpen = false; },
		
		toggleCartDrawer() { cartDrawerOpen = !cartDrawerOpen; },
		openCartDrawer() { cartDrawerOpen = true; },
		closeCartDrawer() { cartDrawerOpen = false; },
		
		toggleSearch() { searchOpen = !searchOpen; },
		closeSearch() { searchOpen = false; },
		
		openNewsletterModal() { newsletterModalOpen = true; },
		closeNewsletterModal() { newsletterModalOpen = false; }
	};
}

export const cart = createCartStore();
export const userStore = createUserStore();
export const ui = createUIStore();
