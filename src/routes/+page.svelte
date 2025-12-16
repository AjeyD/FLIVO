<script lang="ts">
	import Hero from '$lib/components/Hero.svelte';
	import ProductShowcase from '$lib/components/ProductShowcase.svelte';
	import Features from '$lib/components/Features.svelte';
	import NutritionComparison from '$lib/components/NutritionComparison.svelte';
	import Testimonials from '$lib/components/Testimonials.svelte';
	import FAQ from '$lib/components/FAQ.svelte';
</script>

<svelte:head>
	<title>Flivo - High Protein Condiments | Zero Sugar, Maximum Flavor</title>
	<meta name="description" content="Discover Flivo's range of high-protein, zero-sugar condiments. 20g protein per serving. Clean label ingredients. Perfect for fitness enthusiasts." />
</svelte:head>

<Hero />
<ProductShowcase />
<Features />
<NutritionComparison />
<Testimonials />
<FAQ />

<!-- CTA Section -->
<section class="relative py-24 lg:py-36 overflow-hidden">
	<!-- Background -->
	<div class="absolute inset-0 bg-gradient-to-br from-[#7a9b3d] via-[#6a8734] to-[#5a7724]"></div>
	
	<!-- Animated background elements -->
	<div class="absolute inset-0">
		<div class="absolute top-1/4 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse-subtle"></div>
		<div class="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#d4af37]/10 rounded-full blur-3xl animate-pulse-subtle" style="animation-delay: 1s;"></div>
	</div>
	
	<!-- Floating shapes -->
	<div class="absolute top-20 left-10 w-20 h-20 border-2 border-white/10 rounded-2xl rotate-12 animate-float hidden lg:block"></div>
	<div class="absolute bottom-20 right-10 w-16 h-16 border-2 border-white/10 rounded-full animate-float-reverse hidden lg:block" style="animation-delay: 0.5s;"></div>
	<div class="absolute top-1/2 right-1/4 w-12 h-12 bg-white/5 rounded-xl rotate-45 animate-float hidden lg:block" style="animation-delay: 1.2s;"></div>
	
	<div class="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
		<!-- Badge -->
		<div class="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-5 py-2 mb-8 border border-white/10">
			<span class="w-2 h-2 bg-[#d4af37] rounded-full animate-pulse"></span>
			<span class="text-white/90 text-sm font-medium">Limited Time Offer: Free Shipping Above ₹1000</span>
		</div>
		
		<h2 class="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">
			Ready to Upgrade Your
			<span class="block mt-2">Condiment Game?</span>
		</h2>
		<p class="text-white/80 text-xl lg:text-2xl mb-12 max-w-3xl mx-auto leading-relaxed">
			Join thousands of health-conscious customers who've made the switch to Flivo. Experience the perfect blend of nutrition and taste.
		</p>
		
		<!-- Stats -->
		<div class="flex flex-wrap justify-center gap-8 lg:gap-16 mb-12">
			<div class="text-center">
				<div class="text-4xl lg:text-5xl font-bold text-white mb-1">10K+</div>
				<div class="text-white/60 text-sm uppercase tracking-wider">Happy Customers</div>
			</div>
			<div class="hidden sm:block w-px h-16 bg-white/20"></div>
			<div class="text-center">
				<div class="text-4xl lg:text-5xl font-bold text-[#d4af37] mb-1">4.9★</div>
				<div class="text-white/60 text-sm uppercase tracking-wider">Average Rating</div>
			</div>
			<div class="hidden sm:block w-px h-16 bg-white/20"></div>
			<div class="text-center">
				<div class="text-4xl lg:text-5xl font-bold text-white mb-1">20g</div>
				<div class="text-white/60 text-sm uppercase tracking-wider">Protein Per Serve</div>
			</div>
		</div>
		
		<div class="flex flex-col sm:flex-row gap-4 justify-center">
			<a
				href="/shop"
				class="group bg-white text-[#7a9b3d] hover:bg-[#f5f5f5] px-10 py-5 rounded-2xl font-bold text-lg transition-all duration-300 hover:scale-105 shadow-2xl shadow-black/20 flex items-center justify-center gap-3"
			>
				Shop Now
				<svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
				</svg>
			</a>
			<a
				href="/products"
				class="bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white hover:bg-white/20 px-10 py-5 rounded-2xl font-bold text-lg transition-all duration-300 flex items-center justify-center gap-2"
			>
				<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
				</svg>
				Learn More
			</a>
		</div>
	</div>
</section>
