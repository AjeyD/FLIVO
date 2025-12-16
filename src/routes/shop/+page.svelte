<script lang="ts">
	import { products } from '$lib/data';
	import ProductCard from '$lib/components/ProductCard.svelte';
	
	let searchQuery = $state('');
	let selectedCategory = $state('all');
	let sortBy = $state('featured');
	
	const categories = ['all', 'Condiments', 'Spreads', 'Sauces'];
	
	let filteredProducts = $derived.by(() => {
		let result = [...products];
		
		// Filter by category
		if (selectedCategory !== 'all') {
			result = result.filter(p => p.category === selectedCategory);
		}
		
		// Filter by search
		if (searchQuery) {
			const query = searchQuery.toLowerCase();
			result = result.filter(p => 
				p.name.toLowerCase().includes(query) ||
				p.description.toLowerCase().includes(query)
			);
		}
		
		// Sort
		switch (sortBy) {
			case 'price-low':
				result.sort((a, b) => a.price - b.price);
				break;
			case 'price-high':
				result.sort((a, b) => b.price - a.price);
				break;
			case 'rating':
				result.sort((a, b) => b.rating - a.rating);
				break;
			case 'newest':
				result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
				break;
		}
		
		return result;
	});
</script>

<svelte:head>
	<title>Shop - Flivo | High Protein Condiments</title>
	<meta name="description" content="Shop Flivo's range of high-protein, zero-sugar condiments. Free shipping on orders above ₹1000." />
</svelte:head>

<section class="pt-32 pb-20 bg-[#1a1a1a]">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<!-- Page Header -->
		<div class="text-center mb-12">
			<h1 class="text-4xl lg:text-5xl font-bold text-white mb-4">
				Shop <span class="text-[#7a9b3d]">Flivo</span>
			</h1>
			<p class="text-[#a0a0a0] text-lg max-w-xl mx-auto">
				Free shipping on orders above ₹1000
			</p>
		</div>
		
		<!-- Filters -->
		<div class="flex flex-col lg:flex-row gap-4 mb-8">
			<!-- Search -->
			<div class="relative flex-1">
				<svg class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#666]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
				</svg>
				<input
					type="search"
					bind:value={searchQuery}
					placeholder="Search products..."
					class="w-full bg-[#2d2d2d] border border-[#3d3d3d] rounded-lg pl-12 pr-4 py-3 text-white placeholder-[#666] focus:outline-none focus:border-[#7a9b3d]"
				/>
			</div>
			
			<!-- Category Filter -->
			<div class="flex gap-2 overflow-x-auto pb-2 lg:pb-0">
				{#each categories as category}
					<button
						onclick={() => selectedCategory = category}
						class="px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all {selectedCategory === category ? 'bg-[#7a9b3d] text-white' : 'bg-[#2d2d2d] text-[#a0a0a0] hover:bg-[#3d3d3d]'}"
					>
						{category === 'all' ? 'All Products' : category}
					</button>
				{/each}
			</div>
			
			<!-- Sort -->
			<select
				bind:value={sortBy}
				class="bg-[#2d2d2d] border border-[#3d3d3d] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#7a9b3d]"
			>
				<option value="featured">Featured</option>
				<option value="newest">Newest</option>
				<option value="price-low">Price: Low to High</option>
				<option value="price-high">Price: High to Low</option>
				<option value="rating">Top Rated</option>
			</select>
		</div>
		
		<!-- Results Count -->
		<p class="text-[#a0a0a0] mb-6">
			Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
		</p>
		
		<!-- Products Grid -->
		{#if filteredProducts.length > 0}
			<div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
				{#each filteredProducts as product}
					<ProductCard {product} />
				{/each}
			</div>
		{:else}
			<div class="text-center py-16">
				<div class="w-20 h-20 bg-[#2d2d2d] rounded-full flex items-center justify-center mx-auto mb-6">
					<svg class="w-10 h-10 text-[#666]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
					</svg>
				</div>
				<h2 class="text-xl font-bold text-white mb-2">No products found</h2>
				<p class="text-[#a0a0a0]">Try adjusting your search or filters</p>
			</div>
		{/if}
		
		<!-- Free Shipping Banner -->
		<div class="mt-16 bg-gradient-to-r from-[#7a9b3d]/20 to-[#8fb04a]/20 rounded-2xl p-8 border border-[#7a9b3d]/30 text-center">
			<div class="flex items-center justify-center gap-3 mb-4">
				<svg class="w-8 h-8 text-[#7a9b3d]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
				</svg>
				<h3 class="text-xl font-bold text-white">Free Shipping on Orders Above ₹1000</h3>
			</div>
			<p class="text-[#a0a0a0]">
				Enjoy free delivery on all orders above ₹1000. Standard delivery takes 3-7 business days.
			</p>
		</div>
	</div>
</section>
