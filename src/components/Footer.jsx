import React from "react";

const footerLinks = [
	{
		title: "Shop and Learn",
		links: [
			"Store",
			"Mac",
			"iPad",
			"iPhone",
			"Watch",
			"AirPods",
			"TV & Home",
			"AirTag",
			"Accessories",
			"Gift Cards",
			{ bold: true, text: "Apple Wallet" },
			"Wallet",
		],
	},
	{
		title: "Account",
		links: ["Manage Your Apple Account", "Apple Store Account", "iCloud.com"],
	},
	{
		title: "Entertainment",
		links: [
			"Apple One",
			"Apple TV+",
			"Apple Music",
			"Apple Arcade",
			"Apple Podcasts",
			"Apple Books",
			"App Store",
		],
	},
	{
		title: "Apple Store",
		links: [
			"Find a Store",
			"Genius Bar",
			"Today at Apple",
			"Apple Summer Camp",
			"Ways to Buy",
			"Apple Trade In",
			"Recycling Programme",
			"Order Status",
			"Shopping Help",
		],
	},
	{
		title: "For Business",
		links: ["Apple and Business"],
		extra: [
			{
				title: "For Education",
				links: [
					"Apple and Education",
					"Shop for Education",
					"Shop for College",
				],
			},
			{
				title: "For Healthcare",
				links: ["Apple in Healthcare", "Health on Apple Watch"],
			},
		],
	},
	{
		title: "Apple Values",
		links: ["Accessibility", "Environment", "Privacy", "Supply Chain"],
	},
];

const Footer = () => (
	<footer className="bg-[#f5f5f7] pt-8 pb-4 px-4 md:px-16 text-[#1d1d1f] text-sm">
		<div className="max-w-7xl mx-auto">
			<div className="flex flex-col md:flex-row md:gap-12 gap-8">
				{/* Apple Store Online Breadcrumb */}
				<div className="w-full md:w-auto mb-4 flex items-center gap-2">
					<span className="text-2xl"></span>
					<span className="font-medium">Apple Store Online</span>
				</div>
			</div>
			<div className="grid grid-cols-2 md:grid-cols-6 gap-8 mt-2 mb-8">
				{footerLinks.map((section, idx) => (
					<div key={idx}>
						<h4 className="font-semibold mb-2">{section.title}</h4>
						<ul>
							{section.links.map((link, i) =>
								typeof link === "string" ? (
									<li key={i} className="mb-1 hover:underline cursor-pointer">
										{link}
									</li>
								) : (
									<li
										key={i}
										className={`mb-1 ${
											link.bold ? "font-bold" : ""
										} hover:underline cursor-pointer`}
									>
										{link.text}
									</li>
								)
							)}
							{section.extra &&
								section.extra.map((extraSec, j) => (
									<React.Fragment key={j}>
										<h4 className="font-semibold mt-4 mb-2">
											{extraSec.title}
										</h4>
										{extraSec.links.map((l, k) => (
											<li key={k} className="mb-1 hover:underline cursor-pointer">
												{l}
											</li>
										))}
									</React.Fragment>
								))}
						</ul>
					</div>
				))}
			</div>
		
			<hr className="my-4 border-gray-300" />
			<div className="flex flex-col md:flex-row md:justify-between items-start md:items-center text-gray-500 text-xs gap-2">
				<div>Copyright © 2025 Apple Inc. All rights reserved.</div>
				<div className="flex flex-wrap gap-2">
					<a href="#" className="hover:underline">
						Privacy Policy
					</a>{" "}
					|
					<a href="#" className="hover:underline">
						Terms of Use
					</a>{" "}
					|
					<a href="#" className="hover:underline">
						Sales Policy
					</a>{" "}
					|
					<a href="#" className="hover:underline">
						Legal
					</a>{" "}
					|
					<a href="#" className="hover:underline">
						Site Map
					</a>
				</div>
				<div>India</div>
			</div>
		</div>
	</footer>
);

export default Footer;
