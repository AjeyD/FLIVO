<script lang="ts">
	import Button from '$lib/components/Button.svelte';
	
	let formData = $state({
		email: '',
		firstName: '',
		lastName: '',
		address: '',
		city: '',
		state: '',
		pincode: '',
		phone: '',
		paymentMethod: 'card'
	});
	
	let step = $state(1);
	let isProcessing = $state(false);
	
	// Mock order summary
	const orderItems = [
		{ name: 'High Protein Ketchup', quantity: 2, price: 499 }
	];
	const subtotal = orderItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
	const shipping = subtotal >= 1000 ? 0 : 99;
	const total = subtotal + shipping;
	
	async function processPayment() {
		isProcessing = true;
		await new Promise(resolve => setTimeout(resolve, 2000));
		isProcessing = false;
		step = 3;
	}
</script>

<svelte:head>
	<title>Checkout - Flivo</title>
</svelte:head>

<section class="pt-32 pb-20 bg-[#1a1a1a] min-h-screen">
	<div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
		<!-- Progress Steps -->
		<div class="flex items-center justify-center gap-4 mb-12">
			{#each ['Shipping', 'Payment', 'Confirmation'] as stepName, index}
				<div class="flex items-center gap-2">
					<div class="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold {step > index + 1 ? 'bg-[#7a9b3d] text-white' : step === index + 1 ? 'bg-[#7a9b3d] text-white' : 'bg-[#3d3d3d] text-[#666]'}">
						{#if step > index + 1}
							<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
							</svg>
						{:else}
							{index + 1}
						{/if}
					</div>
					<span class="text-{step >= index + 1 ? 'white' : '[#666]'} font-medium hidden sm:block">
						{stepName}
					</span>
				</div>
				{#if index < 2}
					<div class="w-16 h-px bg-{step > index + 1 ? '[#7a9b3d]' : '[#3d3d3d]'}"></div>
				{/if}
			{/each}
		</div>
		
		<div class="grid lg:grid-cols-3 gap-8">
			<!-- Main Content -->
			<div class="lg:col-span-2">
				{#if step === 1}
					<!-- Shipping Form -->
					<div class="bg-gradient-to-br from-[#252525] to-[#2d2d2d] rounded-2xl p-8 border border-[#3d3d3d]">
						<h2 class="text-xl font-bold text-white mb-6">Shipping Information</h2>
						
						<form class="space-y-4">
							<div class="grid sm:grid-cols-2 gap-4">
								<div>
									<label for="firstName" class="block text-white text-sm font-medium mb-2">First Name</label>
									<input
										type="text"
										id="firstName"
										bind:value={formData.firstName}
										required
										class="w-full bg-[#1a1a1a] border border-[#3d3d3d] rounded-lg px-4 py-3 text-white placeholder-[#666] focus:outline-none focus:border-[#7a9b3d]"
									/>
								</div>
								<div>
									<label for="lastName" class="block text-white text-sm font-medium mb-2">Last Name</label>
									<input
										type="text"
										id="lastName"
										bind:value={formData.lastName}
										required
										class="w-full bg-[#1a1a1a] border border-[#3d3d3d] rounded-lg px-4 py-3 text-white placeholder-[#666] focus:outline-none focus:border-[#7a9b3d]"
									/>
								</div>
							</div>
							
							<div>
								<label for="email" class="block text-white text-sm font-medium mb-2">Email</label>
								<input
									type="email"
									id="email"
									bind:value={formData.email}
									required
									class="w-full bg-[#1a1a1a] border border-[#3d3d3d] rounded-lg px-4 py-3 text-white placeholder-[#666] focus:outline-none focus:border-[#7a9b3d]"
								/>
							</div>
							
							<div>
								<label for="phone" class="block text-white text-sm font-medium mb-2">Phone</label>
								<input
									type="tel"
									id="phone"
									bind:value={formData.phone}
									required
									class="w-full bg-[#1a1a1a] border border-[#3d3d3d] rounded-lg px-4 py-3 text-white placeholder-[#666] focus:outline-none focus:border-[#7a9b3d]"
									placeholder="+91"
								/>
							</div>
							
							<div>
								<label for="address" class="block text-white text-sm font-medium mb-2">Address</label>
								<input
									type="text"
									id="address"
									bind:value={formData.address}
									required
									class="w-full bg-[#1a1a1a] border border-[#3d3d3d] rounded-lg px-4 py-3 text-white placeholder-[#666] focus:outline-none focus:border-[#7a9b3d]"
								/>
							</div>
							
							<div class="grid sm:grid-cols-3 gap-4">
								<div>
									<label for="city" class="block text-white text-sm font-medium mb-2">City</label>
									<input
										type="text"
										id="city"
										bind:value={formData.city}
										required
										class="w-full bg-[#1a1a1a] border border-[#3d3d3d] rounded-lg px-4 py-3 text-white placeholder-[#666] focus:outline-none focus:border-[#7a9b3d]"
									/>
								</div>
								<div>
									<label for="state" class="block text-white text-sm font-medium mb-2">State</label>
									<select
										id="state"
										bind:value={formData.state}
										required
										class="w-full bg-[#1a1a1a] border border-[#3d3d3d] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#7a9b3d]"
									>
										<option value="">Select</option>
										<option value="MH">Maharashtra</option>
										<option value="DL">Delhi</option>
										<option value="KA">Karnataka</option>
										<option value="TN">Tamil Nadu</option>
									</select>
								</div>
								<div>
									<label for="pincode" class="block text-white text-sm font-medium mb-2">PIN Code</label>
									<input
										type="text"
										id="pincode"
										bind:value={formData.pincode}
										required
										pattern="[0-9]{6}"
										class="w-full bg-[#1a1a1a] border border-[#3d3d3d] rounded-lg px-4 py-3 text-white placeholder-[#666] focus:outline-none focus:border-[#7a9b3d]"
									/>
								</div>
							</div>
							
							<div class="pt-4">
								<Button onclick={() => step = 2} fullWidth size="lg">
									Continue to Payment
								</Button>
							</div>
						</form>
					</div>
				{:else if step === 2}
					<!-- Payment -->
					<div class="bg-gradient-to-br from-[#252525] to-[#2d2d2d] rounded-2xl p-8 border border-[#3d3d3d]">
						<h2 class="text-xl font-bold text-white mb-6">Payment Method</h2>
						
						<div class="space-y-4 mb-8">
							<label class="flex items-center gap-4 p-4 bg-[#1a1a1a] rounded-lg border border-[#3d3d3d] cursor-pointer hover:border-[#7a9b3d] transition-colors {formData.paymentMethod === 'card' ? 'border-[#7a9b3d]' : ''}">
								<input type="radio" name="payment" value="card" bind:group={formData.paymentMethod} class="text-[#7a9b3d]" />
								<div class="flex-1">
									<div class="text-white font-medium">Credit/Debit Card</div>
									<div class="text-[#666] text-sm">Visa, Mastercard, RuPay</div>
								</div>
								<div class="flex gap-2">
									<div class="w-10 h-6 bg-[#3d3d3d] rounded flex items-center justify-center text-xs text-white">VISA</div>
									<div class="w-10 h-6 bg-[#3d3d3d] rounded flex items-center justify-center text-xs text-white">MC</div>
								</div>
							</label>
							
							<label class="flex items-center gap-4 p-4 bg-[#1a1a1a] rounded-lg border border-[#3d3d3d] cursor-pointer hover:border-[#7a9b3d] transition-colors {formData.paymentMethod === 'upi' ? 'border-[#7a9b3d]' : ''}">
								<input type="radio" name="payment" value="upi" bind:group={formData.paymentMethod} class="text-[#7a9b3d]" />
								<div class="flex-1">
									<div class="text-white font-medium">UPI</div>
									<div class="text-[#666] text-sm">GPay, PhonePe, Paytm</div>
								</div>
								<div class="w-10 h-6 bg-[#3d3d3d] rounded flex items-center justify-center text-xs text-white">UPI</div>
							</label>
							
							<label class="flex items-center gap-4 p-4 bg-[#1a1a1a] rounded-lg border border-[#3d3d3d] cursor-pointer hover:border-[#7a9b3d] transition-colors {formData.paymentMethod === 'cod' ? 'border-[#7a9b3d]' : ''}">
								<input type="radio" name="payment" value="cod" bind:group={formData.paymentMethod} class="text-[#7a9b3d]" />
								<div class="flex-1">
									<div class="text-white font-medium">Cash on Delivery</div>
									<div class="text-[#666] text-sm">Pay when you receive</div>
								</div>
								<div class="w-10 h-6 bg-[#3d3d3d] rounded flex items-center justify-center text-xs text-white">₹</div>
							</label>
						</div>
						
						<div class="flex gap-4">
							<Button variant="outline" onclick={() => step = 1}>
								Back
							</Button>
							<div class="flex-1">
								<Button onclick={processPayment} fullWidth size="lg" disabled={isProcessing}>
									{#if isProcessing}
										Processing...
									{:else}
										Pay ₹{total}
									{/if}
								</Button>
							</div>
						</div>
					</div>
				{:else}
					<!-- Confirmation -->
					<div class="bg-gradient-to-br from-[#252525] to-[#2d2d2d] rounded-2xl p-8 border border-[#3d3d3d] text-center">
						<div class="w-20 h-20 bg-[#7a9b3d]/20 rounded-full flex items-center justify-center mx-auto mb-6">
							<svg class="w-10 h-10 text-[#7a9b3d]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
							</svg>
						</div>
						<h2 class="text-2xl font-bold text-white mb-2">Order Confirmed!</h2>
						<p class="text-[#a0a0a0] mb-4">Your order #FL{Date.now().toString().slice(-6)} has been placed.</p>
						<p class="text-[#666] text-sm mb-8">
							We've sent a confirmation email to {formData.email || 'your email'}.
						</p>
						
						<div class="bg-[#1a1a1a] rounded-xl p-6 mb-6 text-left">
							<h3 class="text-white font-medium mb-4">Order Details</h3>
							{#each orderItems as item}
								<div class="flex justify-between text-[#a0a0a0]">
									<span>{item.name} x{item.quantity}</span>
									<span>₹{item.price * item.quantity}</span>
								</div>
							{/each}
							<hr class="my-4 border-[#3d3d3d]" />
							<div class="flex justify-between text-white font-bold">
								<span>Total</span>
								<span>₹{total}</span>
							</div>
						</div>
						
						<Button href="/" fullWidth size="lg">Continue Shopping</Button>
					</div>
				{/if}
			</div>
			
			<!-- Order Summary Sidebar -->
			<div class="lg:col-span-1">
				<div class="bg-gradient-to-br from-[#252525] to-[#2d2d2d] rounded-2xl p-6 border border-[#3d3d3d] sticky top-24">
					<h3 class="text-lg font-bold text-white mb-4">Order Summary</h3>
					
					{#each orderItems as item}
						<div class="flex gap-4 mb-4">
							<div class="w-16 h-16 bg-[#1a1a1a] rounded-lg flex items-center justify-center flex-shrink-0">
								<div class="w-10 h-12 bg-gradient-to-b from-[#c84d2a] to-[#a03d20] rounded-lg"></div>
							</div>
							<div class="flex-1">
								<div class="text-white font-medium">{item.name}</div>
								<div class="text-[#666] text-sm">Qty: {item.quantity}</div>
								<div class="text-white">₹{item.price * item.quantity}</div>
							</div>
						</div>
					{/each}
					
					<hr class="my-4 border-[#3d3d3d]" />
					
					<div class="space-y-2 text-sm">
						<div class="flex justify-between text-[#a0a0a0]">
							<span>Subtotal</span>
							<span>₹{subtotal}</span>
						</div>
						<div class="flex justify-between text-[#a0a0a0]">
							<span>Shipping</span>
							<span>{shipping === 0 ? 'Free' : `₹${shipping}`}</span>
						</div>
					</div>
					
					<hr class="my-4 border-[#3d3d3d]" />
					
					<div class="flex justify-between text-white font-bold">
						<span>Total</span>
						<span>₹{total}</span>
					</div>
					
					<!-- Trust Badges -->
					<div class="mt-6 pt-6 border-t border-[#3d3d3d] space-y-3">
						<div class="flex items-center gap-2 text-[#666] text-sm">
							<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
							</svg>
							Secure 256-bit SSL encryption
						</div>
						<div class="flex items-center gap-2 text-[#666] text-sm">
							<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
							</svg>
							30-day money-back guarantee
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>
