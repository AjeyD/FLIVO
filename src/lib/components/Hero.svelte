<script lang="ts">
	import Button from './Button.svelte';
</script>

<section class="relative min-h-screen flex items-center overflow-hidden bg-[#0d0d0d]">
	<!-- Animated Background -->
	<div class="absolute inset-0">
		<!-- Gradient mesh background -->
		<div class="absolute inset-0 bg-gradient-to-br from-[#0d0d0d] via-[#141414] to-[#0d0d0d]"></div>
		
		<!-- Animated gradient orbs -->
		<div class="absolute top-0 left-1/4 w-[800px] h-[800px] bg-[#7a9b3d]/10 rounded-full blur-[150px] animate-pulse-subtle"></div>
		<div class="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-[#c84d2a]/8 rounded-full blur-[120px] animate-pulse-subtle" style="animation-delay: 1.5s;"></div>
		<div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-[#d4af37]/5 rounded-full blur-[200px] animate-pulse-subtle" style="animation-delay: 0.8s;"></div>
		
		<!-- Grid overlay -->
		<div class="absolute inset-0 opacity-[0.02]" style="background-image: linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px); background-size: 60px 60px;"></div>
		
		<!-- Noise texture overlay -->
		<div class="absolute inset-0 bg-noise pointer-events-none"></div>
	</div>
	
	<div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 lg:pt-36 pb-20">
		<div class="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
			<!-- Content -->
			<div class="text-center lg:text-left">
				<!-- Premium Badge -->
				<div class="inline-flex items-center gap-3 glass rounded-full px-5 py-2.5 mb-8 animate-fade-in-scale">
					<span class="relative flex h-2.5 w-2.5">
						<span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#7a9b3d] opacity-75"></span>
						<span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#7a9b3d]"></span>
					</span>
					<span class="text-[#7a9b3d] text-sm font-semibold tracking-wide">Now Available Across India</span>
					<svg class="w-4 h-4 text-[#d4af37]" fill="currentColor" viewBox="0 0 20 20">
						<path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
					</svg>
				</div>
				
				<!-- Headline -->
				<h1 class="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-white mb-8 leading-[0.95] tracking-tight">
					<span class="block animate-fade-in-up">Clean Nutrition.</span>
					<span class="block mt-2 animate-fade-in-up stagger-2 bg-gradient-to-r from-[#7a9b3d] via-[#8fb04a] to-[#d4af37] bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
						Maximum Flavor.
					</span>
				</h1>
				
				<!-- Value Props -->
				<div class="flex flex-wrap justify-center lg:justify-start gap-6 mb-10 animate-fade-in-up stagger-3">
					<div class="flex items-center gap-2.5 group">
						<div class="w-10 h-10 rounded-xl bg-[#7a9b3d]/15 flex items-center justify-center group-hover:bg-[#7a9b3d]/25 transition-colors">
							<span class="text-[#7a9b3d] font-bold text-sm">20g</span>
						</div>
						<span class="text-white font-medium">Protein</span>
					</div>
					<div class="flex items-center gap-2.5 group">
						<div class="w-10 h-10 rounded-xl bg-[#c84d2a]/15 flex items-center justify-center group-hover:bg-[#c84d2a]/25 transition-colors">
							<span class="text-[#c84d2a] font-bold text-sm">0g</span>
						</div>
						<span class="text-white font-medium">Sugar</span>
					</div>
					<div class="flex items-center gap-2.5 group">
						<div class="w-10 h-10 rounded-xl bg-[#d4af37]/15 flex items-center justify-center group-hover:bg-[#d4af37]/25 transition-colors">
							<svg class="w-5 h-5 text-[#d4af37]" fill="currentColor" viewBox="0 0 20 20">
								<path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
							</svg>
						</div>
						<span class="text-white font-medium">Clean Label</span>
					</div>
				</div>
				
				<!-- Description -->
				<p class="text-lg lg:text-xl text-[#8a8a8a] mb-10 max-w-lg mx-auto lg:mx-0 leading-relaxed animate-fade-in-up stagger-4">
					India's first high-protein condiments. Fuel your fitness goals without sacrificing the flavors you love.
				</p>
				
				<!-- CTAs -->
				<div class="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in-up stagger-5">
					<Button href="/shop" size="lg">
						<span class="flex items-center gap-2">
							Shop Now
							<svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
							</svg>
						</span>
					</Button>
					<Button href="/products" variant="outline" size="lg">
						Explore Products
					</Button>
				</div>
				
				<!-- Social Proof -->
				<div class="mt-14 flex flex-col sm:flex-row items-center gap-6 animate-fade-in-up stagger-6">
					<div class="flex -space-x-3">
						{#each ['🏋️', '💪', '🥗', '⭐'] as emoji, i}
							<div class="w-11 h-11 rounded-full bg-gradient-to-br from-[#1a1a1a] to-[#252525] border-2 border-[#0d0d0d] flex items-center justify-center text-lg shadow-lg" style="animation-delay: {i * 0.1}s;">
								{emoji}
							</div>
						{/each}
					</div>
					<div class="text-center sm:text-left">
						<div class="flex items-center gap-1.5 justify-center sm:justify-start">
							{#each { length: 5 } as _}
								<svg class="w-4 h-4 text-[#d4af37]" fill="currentColor" viewBox="0 0 20 20">
									<path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
								</svg>
							{/each}
							<span class="text-white font-semibold ml-2">4.9</span>
						</div>
						<p class="text-[#8a8a8a] text-sm mt-1">Loved by <span class="text-[#7a9b3d] font-medium">10,000+</span> fitness enthusiasts</p>
					</div>
				</div>
			</div>
			
			<!-- Product Visual -->
			<div class="relative hidden lg:flex items-center justify-center">
				<div class="relative w-full max-w-lg">
					<!-- Outer glow ring -->
					<div class="absolute inset-0 scale-125">
						<div class="absolute inset-0 rounded-full bg-gradient-to-r from-[#7a9b3d]/20 via-transparent to-[#c84d2a]/20 animate-spin-slow blur-xl"></div>
					</div>
					
					<!-- Main circular container -->
					<div class="relative aspect-square">
						<!-- Rotating dashed border -->
						<div class="absolute inset-4 rounded-full border-2 border-dashed border-[#7a9b3d]/20 animate-spin-slow"></div>
						<div class="absolute inset-12 rounded-full border border-dashed border-[#d4af37]/15 animate-spin-slow" style="animation-direction: reverse; animation-duration: 35s;"></div>
						
						<!-- Central product -->
						<div class="absolute inset-0 flex items-center justify-center">
							<div class="relative group">
								<!-- Product bottle -->
								<div class="relative w-56 h-72 animate-float">
									<!-- Bottle body -->
									<div class="absolute inset-0 bg-gradient-to-b from-[#c84d2a] via-[#b84425] to-[#982f1a] rounded-[2rem] shadow-2xl group-hover:shadow-[0_20px_60px_rgba(200,77,42,0.4)] transition-shadow duration-500">
										<!-- Bottle cap -->
										<div class="absolute -top-5 left-1/2 -translate-x-1/2 w-14 h-7 bg-gradient-to-b from-[#d4af37] to-[#b8962e] rounded-t-xl shadow-lg"></div>
										
										<!-- Label -->
										<div class="absolute inset-x-5 top-14 bottom-10 bg-white rounded-2xl p-5 flex flex-col items-center justify-center shadow-inner">
											<!-- Logo -->
											<div class="w-14 h-14 bg-gradient-to-br from-[#7a9b3d] to-[#6a8734] rounded-xl flex items-center justify-center mb-3 shadow-lg animate-glow-pulse">
												<span class="text-white font-bold text-2xl">F</span>
											</div>
											<span class="text-[#1a1a1a] font-bold text-xl tracking-wide">FLIVO</span>
											<span class="text-[#c84d2a] font-semibold text-sm mt-1">HIGH PROTEIN</span>
											<span class="text-[#666] text-xs mt-0.5">KETCHUP</span>
											
											<!-- Badges -->
											<div class="flex gap-2 mt-4">
												<span class="bg-[#7a9b3d] text-white text-[10px] font-bold px-2.5 py-1 rounded-full">20g PROTEIN</span>
											</div>
											<div class="flex gap-2 mt-2">
												<span class="bg-[#c84d2a]/10 text-[#c84d2a] text-[10px] font-bold px-2 py-0.5 rounded-full">ZERO SUGAR</span>
											</div>
										</div>
										
										<!-- Shine effect -->
										<div class="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent rounded-[2rem] -skew-x-12 translate-x-full group-hover:translate-x-[-200%] transition-transform duration-1000"></div>
									</div>
								</div>
							</div>
						</div>
						
						<!-- Floating badges -->
						<div class="absolute top-8 right-4 animate-float" style="animation-delay: 0.5s;">
							<div class="w-20 h-20 bg-gradient-to-br from-[#7a9b3d] to-[#6a8734] rounded-2xl flex flex-col items-center justify-center shadow-xl hover-glow-green transition-all cursor-default">
								<span class="text-white font-bold text-xl">20g</span>
								<span class="text-white/80 text-[10px] font-medium">PROTEIN</span>
							</div>
						</div>
						
						<div class="absolute bottom-16 left-0 animate-float-reverse" style="animation-delay: 1s;">
							<div class="w-16 h-16 bg-gradient-to-br from-[#c84d2a] to-[#a03d20] rounded-xl flex flex-col items-center justify-center shadow-xl hover-glow-red transition-all cursor-default">
								<span class="text-white font-bold text-lg">0g</span>
								<span class="text-white/80 text-[9px]">SUGAR</span>
							</div>
						</div>
						
						<div class="absolute top-1/4 -left-4 animate-float" style="animation-delay: 1.5s;">
							<div class="w-14 h-14 bg-gradient-to-br from-[#d4af37] to-[#b8962e] rounded-xl flex items-center justify-center shadow-xl hover-glow-gold transition-all cursor-default">
								<span class="text-2xl">🍅</span>
							</div>
						</div>
						
						<div class="absolute bottom-8 right-12 animate-float-reverse" style="animation-delay: 0.7s;">
							<div class="w-12 h-12 bg-gradient-to-br from-[#1a1a1a] to-[#252525] border border-[#3d3d3d] rounded-xl flex items-center justify-center shadow-xl">
								<span class="text-xl">🌿</span>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
	
	<!-- Scroll Indicator -->
	<div class="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
		<span class="text-[#8a8a8a] text-xs uppercase tracking-widest">Scroll</span>
		<div class="w-6 h-10 rounded-full border-2 border-[#3d3d3d] flex justify-center pt-2">
			<div class="w-1.5 h-3 bg-[#7a9b3d] rounded-full animate-bounce"></div>
		</div>
	</div>
</section>
