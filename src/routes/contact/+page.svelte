<script lang="ts">
	import Button from '$lib/components/Button.svelte';
	
	let formData = $state({
		name: '',
		email: '',
		subject: '',
		message: ''
	});
	
	let isSubmitting = $state(false);
	let isSubmitted = $state(false);
	
	async function handleSubmit(e: Event) {
		e.preventDefault();
		isSubmitting = true;
		
		// Simulate form submission
		await new Promise(resolve => setTimeout(resolve, 1500));
		
		isSubmitting = false;
		isSubmitted = true;
		formData = { name: '', email: '', subject: '', message: '' };
	}
	
	const contactInfo = [
		{
			icon: '📧',
			title: 'Email',
			value: 'hello@flivo.in',
			link: 'mailto:hello@flivo.in'
		},
		{
			icon: '📞',
			title: 'Phone',
			value: '+91 98765 43210',
			link: 'tel:+919876543210'
		},
		{
			icon: '📍',
			title: 'Address',
			value: 'Mumbai, Maharashtra, India',
			link: null
		}
	];
	
	const faqs = [
		{
			question: 'What are your business hours?',
			answer: 'Our customer support is available Monday to Saturday, 9 AM to 6 PM IST.'
		},
		{
			question: 'How long does shipping take?',
			answer: 'Standard delivery takes 3-5 business days. Express delivery is available for select locations.'
		},
		{
			question: 'Do you offer wholesale pricing?',
			answer: 'Yes! Contact us at wholesale@flivo.in for bulk orders and partnership opportunities.'
		}
	];
</script>

<svelte:head>
	<title>Contact Us - Flivo</title>
	<meta name="description" content="Get in touch with Flivo. We'd love to hear from you!" />
</svelte:head>

<section class="pt-32 pb-20 bg-[#1a1a1a] min-h-screen">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center mb-12">
			<span class="inline-block px-4 py-2 bg-[#7a9b3d]/20 text-[#7a9b3d] rounded-full text-sm font-medium mb-6">
				Contact Us
			</span>
			<h1 class="text-3xl lg:text-5xl font-bold text-white mb-4">
				We'd Love to Hear From You
			</h1>
			<p class="text-[#a0a0a0] text-lg max-w-2xl mx-auto">
				Have questions, feedback, or just want to say hi? Drop us a message and we'll get back to you as soon as possible.
			</p>
		</div>
		
		<div class="grid lg:grid-cols-3 gap-8">
			<!-- Contact Form -->
			<div class="lg:col-span-2">
				<div class="bg-gradient-to-br from-[#252525] to-[#2d2d2d] rounded-2xl p-8 border border-[#3d3d3d]">
					{#if isSubmitted}
						<div class="text-center py-12">
							<div class="w-20 h-20 bg-[#7a9b3d]/20 rounded-full flex items-center justify-center mx-auto mb-6">
								<svg class="w-10 h-10 text-[#7a9b3d]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
								</svg>
							</div>
							<h3 class="text-2xl font-bold text-white mb-2">Message Sent!</h3>
							<p class="text-[#a0a0a0] mb-6">Thank you for reaching out. We'll get back to you within 24 hours.</p>
							<button
								onclick={() => isSubmitted = false}
								class="text-[#7a9b3d] hover:text-[#8fb04a] font-medium"
							>
								Send another message
							</button>
						</div>
					{:else}
						<form onsubmit={handleSubmit} class="space-y-6">
							<div class="grid md:grid-cols-2 gap-6">
								<div>
									<label for="name" class="block text-white font-medium mb-2">Name</label>
									<input
										type="text"
										id="name"
										bind:value={formData.name}
										required
										class="w-full bg-[#1a1a1a] border border-[#3d3d3d] rounded-lg px-4 py-3 text-white placeholder-[#666] focus:outline-none focus:border-[#7a9b3d] transition-colors"
										placeholder="Your name"
									/>
								</div>
								<div>
									<label for="email" class="block text-white font-medium mb-2">Email</label>
									<input
										type="email"
										id="email"
										bind:value={formData.email}
										required
										class="w-full bg-[#1a1a1a] border border-[#3d3d3d] rounded-lg px-4 py-3 text-white placeholder-[#666] focus:outline-none focus:border-[#7a9b3d] transition-colors"
										placeholder="your@email.com"
									/>
								</div>
							</div>
							
							<div>
								<label for="subject" class="block text-white font-medium mb-2">Subject</label>
								<select
									id="subject"
									bind:value={formData.subject}
									required
									class="w-full bg-[#1a1a1a] border border-[#3d3d3d] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#7a9b3d] transition-colors"
								>
									<option value="" disabled>Select a subject</option>
									<option value="general">General Inquiry</option>
									<option value="order">Order Support</option>
									<option value="wholesale">Wholesale Inquiry</option>
									<option value="feedback">Product Feedback</option>
									<option value="partnership">Partnership Opportunity</option>
								</select>
							</div>
							
							<div>
								<label for="message" class="block text-white font-medium mb-2">Message</label>
								<textarea
									id="message"
									bind:value={formData.message}
									required
									rows="5"
									class="w-full bg-[#1a1a1a] border border-[#3d3d3d] rounded-lg px-4 py-3 text-white placeholder-[#666] focus:outline-none focus:border-[#7a9b3d] transition-colors resize-none"
									placeholder="How can we help you?"
								></textarea>
							</div>
							
							<Button type="submit" fullWidth size="lg" disabled={isSubmitting}>
								{isSubmitting ? 'Sending...' : 'Send Message'}
							</Button>
						</form>
					{/if}
				</div>
			</div>
			
			<!-- Contact Info Sidebar -->
			<div class="lg:col-span-1 space-y-6">
				<!-- Contact Details -->
				<div class="bg-gradient-to-br from-[#252525] to-[#2d2d2d] rounded-2xl p-6 border border-[#3d3d3d]">
					<h3 class="text-lg font-bold text-white mb-4">Contact Information</h3>
					<div class="space-y-4">
						{#each contactInfo as info}
							<div class="flex items-start gap-4">
								<div class="w-10 h-10 bg-[#7a9b3d]/20 rounded-lg flex items-center justify-center flex-shrink-0">
									<span class="text-lg">{info.icon}</span>
								</div>
								<div>
									<div class="text-[#666] text-sm">{info.title}</div>
									{#if info.link}
										<a href={info.link} class="text-white hover:text-[#7a9b3d] transition-colors">
											{info.value}
										</a>
									{:else}
										<div class="text-white">{info.value}</div>
									{/if}
								</div>
							</div>
						{/each}
					</div>
				</div>
				
				<!-- Social Links -->
				<div class="bg-gradient-to-br from-[#252525] to-[#2d2d2d] rounded-2xl p-6 border border-[#3d3d3d]">
					<h3 class="text-lg font-bold text-white mb-4">Follow Us</h3>
					<div class="flex gap-3">
						{#each ['instagram', 'facebook', 'twitter', 'youtube'] as social}
							<a
								href="https://{social}.com/flivo"
								target="_blank"
								rel="noopener noreferrer"
								class="w-10 h-10 bg-[#3d3d3d] hover:bg-[#7a9b3d] rounded-lg flex items-center justify-center text-white transition-colors"
							>
								<span class="text-sm font-bold uppercase">{social[0]}</span>
							</a>
						{/each}
					</div>
				</div>
				
				<!-- Quick FAQs -->
				<div class="bg-gradient-to-br from-[#252525] to-[#2d2d2d] rounded-2xl p-6 border border-[#3d3d3d]">
					<h3 class="text-lg font-bold text-white mb-4">Quick FAQs</h3>
					<div class="space-y-4">
						{#each faqs as faq}
							<div>
								<h4 class="text-white font-medium text-sm mb-1">{faq.question}</h4>
								<p class="text-[#a0a0a0] text-sm">{faq.answer}</p>
							</div>
						{/each}
					</div>
					<a href="/faq" class="inline-block mt-4 text-[#7a9b3d] hover:text-[#8fb04a] text-sm font-medium">
						View all FAQs →
					</a>
				</div>
			</div>
		</div>
	</div>
</section>
