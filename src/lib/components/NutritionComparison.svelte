<script lang="ts">
	import { nutritionComparison } from '$lib/data';
</script>

<section class="relative py-24 lg:py-36 bg-[#0d0d0d] overflow-hidden">
	<!-- Background Effects -->
	<div class="absolute inset-0">
		<div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-[#7a9b3d]/5 rounded-full blur-[200px]"></div>
	</div>
	
	<div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<!-- Section Header -->
		<div class="text-center mb-16">
			<div class="inline-flex items-center gap-2 glass rounded-full px-5 py-2 mb-6">
				<span class="w-1.5 h-1.5 bg-[#7a9b3d] rounded-full animate-pulse"></span>
				<span class="text-[#7a9b3d] text-sm font-semibold uppercase tracking-wider">Compare & Choose</span>
			</div>
			<h2 class="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">
				Flivo vs <span class="text-[#c84d2a]">Traditional</span> Ketchup
			</h2>
			<p class="text-[#8a8a8a] text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed">
				See the difference for yourself. Our formula delivers more nutrition in every serving.
			</p>
		</div>
		
		<!-- Comparison Table -->
		<div class="max-w-4xl mx-auto">
			<div class="glass rounded-3xl overflow-hidden border border-[#2d2d2d]">
				<!-- Header -->
				<div class="grid grid-cols-3 bg-[#1a1a1a]/80 border-b border-[#2d2d2d]">
					<div class="p-5 lg:p-8 text-center">
						<span class="text-[#8a8a8a] font-medium">Metric</span>
					</div>
					<div class="p-5 lg:p-8 text-center bg-gradient-to-b from-[#7a9b3d]/15 to-[#7a9b3d]/5 border-x border-[#2d2d2d] relative">
						<div class="absolute -top-px left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#7a9b3d]/50 to-transparent"></div>
						<div class="flex items-center justify-center gap-3">
							<div class="w-10 h-10 bg-gradient-to-br from-[#7a9b3d] to-[#6a8734] rounded-xl flex items-center justify-center shadow-lg shadow-[#7a9b3d]/20">
								<span class="text-white font-bold text-lg">F</span>
							</div>
							<span class="text-[#7a9b3d] font-bold text-lg">Flivo</span>
						</div>
					</div>
					<div class="p-5 lg:p-8 text-center">
						<span class="text-[#8a8a8a] font-medium">Traditional</span>
					</div>
				</div>
				
				<!-- Rows -->
				{#each nutritionComparison as row, i}
					<div class="grid grid-cols-3 border-b border-[#1a1a1a] last:border-0 hover:bg-[#1a1a1a]/50 transition-colors group">
						<div class="p-5 lg:p-6 flex items-center">
							<span class="text-white font-medium group-hover:text-[#7a9b3d] transition-colors">{row.metric}</span>
						</div>
						<div class="p-5 lg:p-6 text-center bg-[#7a9b3d]/5 border-x border-[#1a1a1a] flex items-center justify-center">
							<span class="text-[#7a9b3d] font-bold text-xl flex items-center gap-2">
								{row.flivo}
								{#if row.advantage}
									<span class="w-6 h-6 bg-[#7a9b3d] rounded-full flex items-center justify-center shadow-lg shadow-[#7a9b3d]/30">
										<svg class="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
											<path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
										</svg>
									</span>
								{/if}
							</span>
						</div>
						<div class="p-5 lg:p-6 text-center flex items-center justify-center">
							<span class="text-[#6a6a6a] text-lg">{row.traditional}</span>
						</div>
					</div>
				{/each}
			</div>
			
			<!-- Per Serving Note -->
			<p class="text-center text-[#5a5a5a] text-sm mt-6 flex items-center justify-center gap-2">
				<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
				</svg>
				Nutritional values per 30g serving
			</p>
		</div>
		
		<!-- Bottom CTA -->
		<div class="text-center mt-14">
			<a
				href="/products/ketchup"
				class="inline-flex items-center gap-3 text-[#7a9b3d] hover:text-[#8fb04a] font-semibold transition-colors group"
			>
				View Full Nutrition Facts
				<svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
				</svg>
			</a>
		</div>
	</div>
</section>
