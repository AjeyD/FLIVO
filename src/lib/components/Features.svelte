<script lang="ts">
	const features = [
		{
			icon: 'bolt',
			title: 'High Protein Power',
			description: '20g of quality protein per serving to support muscle growth and recovery. Every meal becomes a macro-friendly opportunity.',
			color: 'green',
			stat: '20g',
			statLabel: 'Protein'
		},
		{
			icon: 'zero',
			title: 'Zero Added Sugar',
			description: 'Naturally sweetened with stevia. Perfect for keto, diabetic-friendly diets, or anyone cutting back on sugar.',
			color: 'red',
			stat: '0g',
			statLabel: 'Sugar'
		},
		{
			icon: 'badge',
			title: 'Clean Label',
			description: 'No artificial preservatives, colors, or flavors. Just real ingredients you can pronounce and trust.',
			color: 'gold',
			stat: '100%',
			statLabel: 'Natural'
		},
		{
			icon: 'heart',
			title: 'Made with Love',
			description: 'Crafted in India with premium ingredients. Supporting local farmers and sustainable practices.',
			color: 'green',
			stat: '🇮🇳',
			statLabel: 'Made in India'
		},
		{
			icon: 'clock',
			title: 'Quick & Convenient',
			description: 'Ready to use straight from the bottle. Perfect for busy lifestyles and meal prep routines.',
			color: 'red',
			stat: '30s',
			statLabel: 'Ready'
		},
		{
			icon: 'smile',
			title: 'Incredible Taste',
			description: 'Flavor without filter. Our unique formula delivers the authentic taste of traditional condiments.',
			color: 'gold',
			stat: '4.9★',
			statLabel: 'Rated'
		}
	];
	
	const colorMap = {
		green: {
			bg: 'bg-[#7a9b3d]',
			bgLight: 'bg-[#7a9b3d]/15',
			border: 'border-[#7a9b3d]',
			text: 'text-[#7a9b3d]',
			glow: 'shadow-[0_0_40px_rgba(122,155,61,0.3)]',
			gradient: 'from-[#7a9b3d] to-[#6a8734]'
		},
		red: {
			bg: 'bg-[#c84d2a]',
			bgLight: 'bg-[#c84d2a]/15',
			border: 'border-[#c84d2a]',
			text: 'text-[#c84d2a]',
			glow: 'shadow-[0_0_40px_rgba(200,77,42,0.3)]',
			gradient: 'from-[#c84d2a] to-[#a03d20]'
		},
		gold: {
			bg: 'bg-[#d4af37]',
			bgLight: 'bg-[#d4af37]/15',
			border: 'border-[#d4af37]',
			text: 'text-[#d4af37]',
			glow: 'shadow-[0_0_40px_rgba(212,175,55,0.3)]',
			gradient: 'from-[#d4af37] to-[#b8962e]'
		}
	};
</script>

<section class="relative py-24 lg:py-36 bg-[#0d0d0d] overflow-hidden">
	<!-- Background Effects -->
	<div class="absolute inset-0">
		<div class="absolute top-1/2 left-1/4 w-[600px] h-[600px] bg-[#7a9b3d]/5 rounded-full blur-[150px]"></div>
		<div class="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#c84d2a]/5 rounded-full blur-[150px]"></div>
	</div>
	
	<div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<!-- Section Header -->
		<div class="text-center mb-20">
			<div class="inline-flex items-center gap-2 glass rounded-full px-5 py-2 mb-6">
				<span class="w-1.5 h-1.5 bg-[#d4af37] rounded-full animate-pulse"></span>
				<span class="text-[#d4af37] text-sm font-semibold uppercase tracking-wider">Why Choose Flivo?</span>
			</div>
			<h2 class="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">
				The <span class="bg-gradient-to-r from-[#7a9b3d] via-[#8fb04a] to-[#d4af37] bg-clip-text text-transparent">Smarter</span> Choice
			</h2>
			<p class="text-[#8a8a8a] text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed">
				We've reimagined your favorite condiments to support your health goals without sacrificing the flavors you love.
			</p>
		</div>
		
		<!-- Features Grid -->
		<div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
			{#each features as feature, i}
				{@const colors = colorMap[feature.color as keyof typeof colorMap]}
				<div 
					class="group relative glass rounded-3xl p-8 border border-[#2d2d2d] hover:{colors.border} transition-all duration-500 hover:-translate-y-2 hover:{colors.glow}"
					style="animation-delay: {i * 0.1}s;"
				>
					<!-- Gradient overlay on hover -->
					<div class="absolute inset-0 rounded-3xl bg-gradient-to-br {colors.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500"></div>
					
					<!-- Top row: Icon and stat -->
					<div class="relative flex items-start justify-between mb-6">
						<div class="w-14 h-14 {colors.bgLight} rounded-2xl flex items-center justify-center group-hover:{colors.bg} transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
							{#if feature.icon === 'bolt'}
								<svg class="w-7 h-7 {colors.text} group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
								</svg>
							{:else if feature.icon === 'zero'}
								<svg class="w-7 h-7 {colors.text} group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
								</svg>
							{:else if feature.icon === 'badge'}
								<svg class="w-7 h-7 {colors.text} group-hover:text-[#1a1a1a] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
								</svg>
							{:else if feature.icon === 'heart'}
								<svg class="w-7 h-7 {colors.text} group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
								</svg>
							{:else if feature.icon === 'clock'}
								<svg class="w-7 h-7 {colors.text} group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
								</svg>
							{:else if feature.icon === 'smile'}
								<svg class="w-7 h-7 {colors.text} group-hover:text-[#1a1a1a] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
								</svg>
							{/if}
						</div>
						
						<!-- Stat badge -->
						<div class="text-right opacity-60 group-hover:opacity-100 transition-opacity">
							<div class="text-xl font-bold {colors.text}">{feature.stat}</div>
							<div class="text-xs text-[#6a6a6a] uppercase tracking-wide">{feature.statLabel}</div>
						</div>
					</div>
					
					<!-- Content -->
					<div class="relative">
						<h3 class="text-xl font-bold text-white mb-3 group-hover:{colors.text} transition-colors">{feature.title}</h3>
						<p class="text-[#8a8a8a] leading-relaxed group-hover:text-[#a0a0a0] transition-colors">
							{feature.description}
						</p>
					</div>
					
					<!-- Bottom accent line -->
					<div class="absolute bottom-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-[#3d3d3d] to-transparent group-hover:via-current group-hover:{colors.text} opacity-0 group-hover:opacity-30 transition-opacity"></div>
				</div>
			{/each}
		</div>
		
		<!-- Bottom CTA -->
		<div class="text-center mt-16">
			<a 
				href="/products" 
				class="inline-flex items-center gap-3 text-[#7a9b3d] hover:text-[#8fb04a] font-semibold transition-colors group"
			>
				<span>Explore All Products</span>
				<svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
				</svg>
			</a>
		</div>
	</div>
</section>
