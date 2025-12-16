<script lang="ts">
	import { products } from '$lib/data';
	import ProductCard from './ProductCard.svelte';
	import Button from './Button.svelte';
</script>

<section class="relative py-24 lg:py-36 bg-[#0d0d0d] overflow-hidden">
	<!-- Background Effects -->
	<div class="absolute inset-0">
		<div class="absolute bottom-0 left-1/4 w-[800px] h-[800px] bg-[#c84d2a]/5 rounded-full blur-[200px]"></div>
		<div class="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-[#7a9b3d]/5 rounded-full blur-[150px]"></div>
	</div>
	
	<div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<!-- Section Header -->
		<div class="text-center mb-16">
			<div class="inline-flex items-center gap-2 glass rounded-full px-5 py-2 mb-6">
				<span class="w-1.5 h-1.5 bg-[#7a9b3d] rounded-full animate-pulse"></span>
				<span class="text-[#7a9b3d] text-sm font-semibold uppercase tracking-wider">Our Products</span>
			</div>
			<h2 class="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">
				Fuel Your <span class="bg-gradient-to-r from-[#7a9b3d] via-[#8fb04a] to-[#d4af37] bg-clip-text text-transparent">Fitness</span> Journey
			</h2>
			<p class="text-[#8a8a8a] text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed">
				Discover our range of high-protein, zero-sugar condiments designed for health-conscious individuals who refuse to compromise on taste.
			</p>
		</div>
		
		<!-- Products Grid -->
		<div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
			{#each products as product, i}
				<div style="animation-delay: {i * 0.1}s;" class="animate-fade-in-up">
					<ProductCard {product} />
				</div>
			{/each}
		</div>
		
		<!-- CTA -->
		<div class="text-center mt-16">
			<Button href="/shop" variant="outline" size="lg">
				<span class="flex items-center gap-2">
					View All Products
					<svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
					</svg>
				</span>
			</Button>
		</div>
	</div>
</section>
