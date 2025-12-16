// Product Types
export interface Product {
	id: string;
	name: string;
	slug: string;
	description: string;
	shortDescription: string;
	price: number;
	originalPrice?: number;
	images: string[];
	category: string;
	protein: number;
	sugar: number;
	calories: number;
	servingSize: string;
	ingredients: string[];
	benefits: string[];
	inStock: boolean;
	isNew?: boolean;
	isComingSoon?: boolean;
	rating: number;
	reviewCount: number;
}

export interface CartItem {
	product: Product;
	quantity: number;
}

export interface Review {
	id: string;
	productId: string;
	userName: string;
	userAvatar?: string;
	rating: number;
	title: string;
	content: string;
	date: string;
	verified: boolean;
	helpful: number;
	images?: string[];
}

export interface FAQ {
	question: string;
	answer: string;
	category?: string;
}

export interface Testimonial {
	id: string;
	name: string;
	role: string;
	avatar?: string;
	content: string;
	rating: number;
	productUsed?: string;
}

export interface NutritionComparison {
	metric: string;
	flivo: string | number;
	traditional: string | number;
	advantage: boolean;
}

export interface BlogPost {
	id: string;
	slug: string;
	title: string;
	excerpt: string;
	content: string;
	image: string;
	author: string;
	date: string;
	category: string;
	readTime: number;
}

export interface Recipe {
	id: string;
	slug: string;
	title: string;
	description: string;
	image: string;
	prepTime: number;
	cookTime: number;
	servings: number;
	difficulty: 'Easy' | 'Medium' | 'Hard';
	ingredients: string[];
	instructions: string[];
	products: string[];
	calories: number;
	protein: number;
	carbs?: number;
	time?: string;
	emoji?: string;
	category?: string;
}

export interface User {
	id: string;
	email: string;
	name: string;
	avatar?: string;
	addresses?: Address[];
}

export interface Address {
	id: string;
	name: string;
	street: string;
	city: string;
	state: string;
	pincode: string;
	phone: string;
	isDefault: boolean;
}

export interface Order {
	id: string;
	userId: string;
	items: CartItem[];
	total: number;
	status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
	shippingAddress: Address;
	paymentMethod: string;
	createdAt: string;
	updatedAt: string;
}
