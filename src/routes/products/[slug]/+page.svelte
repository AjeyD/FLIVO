<script lang="ts">
	import ProductCard from '$lib/components/ProductCard.svelte';
	import Button from '$lib/components/Button.svelte';
	
	interface Props {
		data: {
			product: import('$lib/types').Product;
			relatedProducts: import('$lib/types').Product[];
		};
	}
	
	let { data }: Props = $props();
	let { product, relatedProducts } = data;
	
	let quantity = $state(1);
	let selectedImage = $state(0);
	
	function incrementQuantity() {
		quantity++;
	}
	
	function decrementQuantity() {
		if (quantity > 1) quantity--;
	}
	
	function addToCart() {
		// TODO: Implement cart functionality
		alert(`Added ${quantity} ${product.name} to cart!`);
	}
</script>

<svelte:head>
	<title>{product.name} - Flivo | High Protein Condiments</title>
	<meta name="description" content={product.description} />
</svelte:head>

<section class="pt-24 lg:pt-32 pb-20 bg-[#1a1a1a]">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<!-- Breadcrumb -->
		<nav class="mb-8">
			<ol class="flex items-center space-x-2 text-sm">
				<li><a href="/" class="text-[#a0a0a0] hover:text-[#7a9b3d]">Home</a></li>
				<li class="text-[#666]">/</li>
				<li><a href="/products" class="text-[#a0a0a0] hover:text-[#7a9b3d]">Products</a></li>
				<li class="text-[#666]">/</li>
				<li class="text-white">{product.name}</li>
			</ol>
		</nav>
		
		<div class="grid lg:grid-cols-2 gap-12 lg:gap-20">
			<!-- Product Images -->
			<div class="space-y-4">
				<!-- Main Image -->
				<div class="aspect-square bg-gradient-to-br from-[#252525] to-[#2d2d2d] rounded-2xl overflow-hidden border border-[#3d3d3d] flex items-center justify-center">
					<div class="w-full h-full p-12 flex items-center justify-center">
						<div class="w-64 h-80 bg-gradient-to-b from-[#c84d2a] to-[#a03d20] rounded-3xl shadow-2xl relative">
							<div class="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4 w-12 h-8 bg-[#d4af37] rounded-t-xl"></div>
							<div class="absolute inset-x-4 top-16 bottom-8 bg-white rounded-xl p-4 flex flex-col items-center justify-center">
								<div class="w-12 h-12 bg-gradient-to-br from-[#7a9b3d] to-[#8fb04a] rounded-xl flex items-center justify-center mb-2">
									<span class="text-white font-bold text-xl">F</span>
								</div>
								<span class="text-[#1a1a1a] font-bold text-lg">FLIVO</span>
								<span class="text-[#c84d2a] font-semibold text-sm">HIGH PROTEIN</span>
								<span class="text-[#666] text-xs mt-1">{product.name.toUpperCase().replace('HIGH PROTEIN ', '')}</span>
								<div class="mt-4">
									<span class="bg-[#7a9b3d] text-white text-xs px-2 py-1 rounded-full">{product.protein}g Protein</span>
								</div>
							</div>
						</div>
					</div>
				</div>
				
				<!-- Thumbnail Images -->
				<div class="grid grid-cols-4 gap-3">
					{#each { length: 4 } as _, i}
						<button
							onclick={() => selectedImage = i}
							class="aspect-square bg-[#252525] rounded-xl border transition-all {selectedImage === i ? 'border-[#7a9b3d]' : 'border-[#3d3d3d] hover:border-[#666]'}"
						>
							<span class="text-2xl">🍅</span>
						</button>
					{/each}
				</div>
			</div>
			
			<!-- Product Info -->
			<div class="space-y-6">
				<!-- Badges -->
				<div class="flex flex-wrap gap-2">
					{#if product.isNew}
						<span class="bg-[#7a9b3d] text-white px-3 py-1 rounded-full text-sm font-semibold">New</span>
					{/if}
					{#if product.isComingSoon}
						<span class="bg-[#d4af37] text-[#1a1a1a] px-3 py-1 rounded-full text-sm font-semibold">Coming Soon</span>
					{/if}
					<span class="bg-[#7a9b3d]/20 text-[#7a9b3d] px-3 py-1 rounded-full text-sm font-semibold">{product.protein}g Protein</span>
					<span class="bg-[#c84d2a]/20 text-[#c84d2a] px-3 py-1 rounded-full text-sm font-semibold">{product.sugar}g Sugar</span>
				</div>
				
				<!-- Title -->
				<h1 class="text-3xl lg:text-4xl font-bold text-white">{product.name}</h1>
				
				<!-- Rating -->
				{#if product.rating > 0}
					<div class="flex items-center gap-3">
						<div class="flex">
							{#each { length: 5 } as _, i}
								<svg
									class="w-5 h-5 {i < Math.floor(product.rating) ? 'text-[#d4af37]' : 'text-[#3d3d3d]'}"
									fill="currentColor"
									viewBox="0 0 20 20"
								>
									<path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
								</svg>
							{/each}
						</div>
						<span class="text-white font-medium">{product.rating}</span>
						<span class="text-[#a0a0a0]">({product.reviewCount} reviews)</span>
					</div>
				{/if}
				
				<!-- Price -->
				<div class="flex items-baseline gap-3">
					<span class="text-4xl font-bold text-white">₹{product.price}</span>
					{#if product.originalPrice}
						<span class="text-xl text-[#666] line-through">₹{product.originalPrice}</span>
						<span class="bg-[#c84d2a] text-white px-2 py-1 rounded text-sm font-semibold">
							Save ₹{product.originalPrice - product.price}
						</span>
					{/if}
				</div>
				
				<!-- Description -->
				<p class="text-[#a0a0a0] text-lg leading-relaxed">{product.description}</p>
				
				<!-- Benefits -->
				<div class="space-y-3">
					<h3 class="text-white font-semibold">Key Benefits:</h3>
					<ul class="space-y-2">
						{#each product.benefits as benefit}
							<li class="flex items-start gap-3 text-[#a0a0a0]">
								<svg class="w-5 h-5 text-[#7a9b3d] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
								</svg>
								{benefit}
							</li>
						{/each}
					</ul>
				</div>
				
				<!-- Add to Cart -->
				{#if product.inStock && !product.isComingSoon}
					<div class="flex flex-col sm:flex-row gap-4 pt-4">
						<div class="flex items-center bg-[#2d2d2d] rounded-lg border border-[#3d3d3d]">
							<button
								onclick={decrementQuantity}
								class="px-4 py-3 text-white hover:bg-[#3d3d3d] rounded-l-lg transition-colors"
								aria-label="Decrease quantity"
							>
								<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4" />
								</svg>
							</button>
							<span class="px-6 py-3 text-white font-semibold min-w-[60px] text-center">{quantity}</span>
							<button
								onclick={incrementQuantity}
								class="px-4 py-3 text-white hover:bg-[#3d3d3d] rounded-r-lg transition-colors"
								aria-label="Increase quantity"
							>
								<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
								</svg>
							</button>
						</div>
						<Button onclick={addToCart} size="lg" class="flex-1">
							Add to Cart - ₹{product.price * quantity}
						</Button>
					</div>
				{:else if product.isComingSoon}
					<div class="pt-4">
						<Button variant="secondary" size="lg" fullWidth>
							Notify Me When Available
						</Button>
					</div>
				{:else}
					<div class="pt-4">
						<Button disabled size="lg" fullWidth>
							Out of Stock
						</Button>
					</div>
				{/if}
				
				<!-- Shipping Info -->
				<div class="flex flex-wrap gap-6 pt-6 border-t border-[#3d3d3d]">
					<div class="flex items-center gap-2 text-[#a0a0a0]">
						<svg class="w-5 h-5 text-[#7a9b3d]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
						</svg>
						Free shipping on ₹1000+
					</div>
					<div class="flex items-center gap-2 text-[#a0a0a0]">
						<svg class="w-5 h-5 text-[#7a9b3d]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
						</svg>
						Easy returns
					</div>
				</div>
			</div>
		</div>
		
		<!-- Nutrition Info -->
		<div class="mt-20">
			<h2 class="text-2xl font-bold text-white mb-8">Nutrition Information</h2>
			<div class="bg-gradient-to-br from-[#252525] to-[#2d2d2d] rounded-2xl p-8 border border-[#3d3d3d]">
				<div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
					<div class="text-center p-4 bg-[#1a1a1a] rounded-xl">
						<div class="text-3xl font-bold text-[#7a9b3d]">{product.protein}g</div>
						<div class="text-[#a0a0a0]">Protein</div>
					</div>
					<div class="text-center p-4 bg-[#1a1a1a] rounded-xl">
						<div class="text-3xl font-bold text-[#c84d2a]">{product.sugar}g</div>
						<div class="text-[#a0a0a0]">Sugar</div>
					</div>
					<div class="text-center p-4 bg-[#1a1a1a] rounded-xl">
						<div class="text-3xl font-bold text-[#d4af37]">{product.calories}</div>
						<div class="text-[#a0a0a0]">Calories</div>
					</div>
					<div class="text-center p-4 bg-[#1a1a1a] rounded-xl">
						<div class="text-3xl font-bold text-white">{product.servingSize}</div>
						<div class="text-[#a0a0a0]">Serving Size</div>
					</div>
				</div>
				
				<div class="mt-8">
					<h3 class="text-white font-semibold mb-4">Ingredients:</h3>
					<p class="text-[#a0a0a0]">{product.ingredients.join(', ')}</p>
				</div>
			</div>
		</div>
		
		<!-- Related Products -->
		{#if relatedProducts.length > 0}
			<div class="mt-20">
				<h2 class="text-2xl font-bold text-white mb-8">You May Also Like</h2>
				<div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
					{#each relatedProducts as product}
						<ProductCard {product} />
					{/each}
				</div>
			</div>
		{/if}
	</div>
</section>
