import os
import io
import base64
from PIL import Image

base_dir = r"C:\Users\kmbb1\.gemini\antigravity\scratch\boston-luxury-home\public\images\property"
gallery_dir = os.path.join(base_dir, "gallery")

def get_optimized_base64(filepath, max_width=1200, quality=82):
    if not os.path.exists(filepath):
        print(f"Warning: {filepath} not found")
        return ""
    with Image.open(filepath) as img:
        # Convert RGBA / P to RGB if needed
        if img.mode in ("RGBA", "P"):
            img = img.convert("RGB")
        
        # Resize proportionally if width > max_width
        w, h = img.size
        if w > max_width:
            new_h = int(h * (max_width / w))
            img = img.resize((max_width, new_h), Image.Resampling.LANCZOS)
        
        buffer = io.BytesIO()
        img.save(buffer, format="JPEG", quality=quality, optimize=True)
        data = buffer.getvalue()
        
    b64 = base64.b64encode(data).decode("utf-8")
    kb_size = len(data) / 1024
    print(f"Optimized {os.path.basename(filepath)}: {kb_size:.1f} KB")
    return f"data:image/jpeg;base64,{b64}"

print("Optimizing and encoding key images...")
hero_day = get_optimized_base64(os.path.join(base_dir, "hero-daylight.jpg"), max_width=1280, quality=84)
hero_twi = get_optimized_base64(os.path.join(base_dir, "hero-twilight.jpg"), max_width=1280, quality=84)
kitchen = get_optimized_base64(os.path.join(base_dir, "kitchen-main.jpg"), max_width=900, quality=82)
living = get_optimized_base64(os.path.join(base_dir, "living-room.jpg"), max_width=900, quality=82)
bedroom = get_optimized_base64(os.path.join(base_dir, "master-bedroom.jpg"), max_width=900, quality=82)
# Gallery extras
dinner = get_optimized_base64(os.path.join(gallery_dir, "05_Dinner_room.jpg"), max_width=800, quality=78)
family_room = get_optimized_base64(os.path.join(gallery_dir, "14_Family_Room.jpg"), max_width=800, quality=78)
bath = get_optimized_base64(os.path.join(gallery_dir, "17_Bathroom_Master_s.png"), max_width=800, quality=78)
garage = get_optimized_base64(os.path.join(gallery_dir, "01_Garage.jpg"), max_width=800, quality=78)
entrance = get_optimized_base64(os.path.join(gallery_dir, "03_Entrance.jpg"), max_width=800, quality=78)

html_content = f"""<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>976 Broadway, Boston Metro | Turnkey 3-Bed, 2.5-Bath Colonial</title>
  <meta name="description" content="Explore 976 Broadway: A newly built 2,592 sq ft colonial home in Greater Boston. 3 beds, 2.5 baths, 2-car garage, chef's kitchen, walk-up attic, and 6-month builder warranty.">
  
  <!-- Preconnect Google Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,600&display=swap" rel="stylesheet">
  
  <!-- Tailwind CSS via CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {{
      theme: {{
        extend: {{
          colors: {{
            navy: {{
              900: '#0b1528',
              850: '#0f1d36',
              800: '#132647',
            }},
            terracotta: {{
              500: '#d95a32',
              600: '#c44822',
              700: '#a93717',
            }},
            cream: {{
              50: '#faf8f5',
              100: '#f5f0e8',
            }}
          }},
          fontFamily: {{
            serif: ['"Playfair Display"', 'Georgia', 'serif'],
            sans: ['Inter', 'system-ui', 'sans-serif'],
          }}
        }}
      }}
    }}
  </script>

  <style>
    body {{
      font-family: 'Inter', system-ui, sans-serif;
      background-color: #ffffff;
      color: #1e293b;
      margin: 0;
      padding: 0;
    }}
    .font-serif {{
      font-family: 'Playfair Display', Georgia, serif;
    }}
    ::-webkit-scrollbar {{
      width: 8px;
    }}
    ::-webkit-scrollbar-track {{
      background: #f1f5f9;
    }}
    ::-webkit-scrollbar-thumb {{
      background: #cbd5e1;
      border-radius: 4px;
    }}
    ::-webkit-scrollbar-thumb:hover {{
      background: #94a3b8;
    }}
  </style>
</head>
<body class="selection:bg-terracotta-500 selection:text-white">

  <!-- 1. HEADER (Matching Mockup) -->
  <header class="w-full bg-white border-b border-slate-100 py-4 px-4 sm:px-8 sticky top-0 z-40">
    <div class="max-w-6xl mx-auto flex items-center justify-between">
      <!-- Left: Brand -->
      <a href="#" class="group">
        <span class="block font-serif font-black text-xl sm:text-2xl text-navy-900 tracking-tight leading-none">
          BOSTON
        </span>
        <span class="block text-[10px] sm:text-[11px] font-sans font-bold tracking-[0.25em] text-slate-500 uppercase mt-0.5">
          PREMIER LIVING
        </span>
      </a>

      <!-- Right: Phone & Equal Housing Icon -->
      <div class="flex items-center space-x-4 sm:space-x-6">
        <a href="tel:6173889697" class="flex items-center text-navy-900 hover:text-terracotta-600 font-bold text-sm sm:text-base transition">
          <svg class="w-4 h-4 mr-2 text-terracotta-500 fill-terracotta-500" viewBox="0 0 24 24" fill="currentColor">
            <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1.02l-2.2 2.2z"/>
          </svg>
          (617) 388-9697
        </a>

        <!-- Equal Housing Icon -->
        <div class="flex items-center text-navy-900" title="Equal Housing Opportunity">
          <svg class="w-6 h-6 text-navy-900" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L2 9.5V21h7v-6h6v6h7V9.5L12 2zm0 3.3l5.5 4.125V18.5h-2v-6H8.5v6h-2V9.425L12 5.3z"/>
          </svg>
        </div>
      </div>
    </div>
  </header>

  <main>
    <!-- 2. HERO SECTION -->
    <section class="pt-6 sm:pt-10 pb-8 sm:pb-12 bg-white">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <!-- Headline & Subtitle -->
        <div class="max-w-3xl mb-8">
          <h1 class="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-navy-900 tracking-tight leading-tight">
            Stunning 3-Bed, 2.5-Bath Turnkey Home in Boston
          </h1>
          <p class="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            Steps from MBTA, top schools &amp; dining. Includes private 2-car parking and modern upgrades.
          </p>
        </div>

        <!-- Hero Grid: Left Form, Right Visual -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          <!-- Left Column: Form Card -->
          <div id="schedule-tour" class="lg:col-span-5 w-full">
            <div class="w-full bg-navy-900 text-white rounded-xl p-5 sm:p-6 shadow-xl border border-slate-700/80">
              
              <!-- Form Success Container -->
              <div id="form-success" class="hidden py-4 text-center">
                <div class="w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                  </svg>
                </div>
                <h3 class="text-xl font-serif font-bold text-white mb-1">Showing Scheduled!</h3>
                <p class="text-slate-300 text-xs mb-3">
                  Thank you, <strong id="success-buyer-name" class="text-white"></strong>. Listing specialist <strong class="text-white">Joel Rubiera</strong> has received your private tour request for <strong class="text-white">976 Broadway</strong>.
                </p>
                <div class="p-3 bg-navy-850 rounded-lg border border-slate-700 text-xs text-left mb-4 text-slate-300 space-y-1">
                  <div><strong>Property:</strong> 976 Broadway, Haverhill MA</div>
                  <div><strong>Selected Slot:</strong> <span id="success-tour-slot" class="text-amber-400 font-semibold">Priority Callback</span></div>
                  <div><strong>Phone SMS:</strong> <span id="success-buyer-phone" class="text-white"></span></div>
                </div>
                <button type="button" onclick="resetForm()" class="px-4 py-2 rounded bg-slate-800 text-slate-300 text-xs hover:bg-slate-700">
                  Book Another Tour
                </button>
              </div>

              <!-- Main Lead Form -->
              <form id="leadForm" onsubmit="handleFormSubmit(event)" class="space-y-3">
                <input type="text" name="company_website" id="company_website" class="hidden" tabindex="-1" autocomplete="off">

                <!-- Full Name -->
                <div>
                  <input type="text" id="fullName" name="fullName" required placeholder="Full Name" aria-label="Full Name"
                    class="w-full px-3.5 py-2.5 rounded bg-white text-slate-900 placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500 border border-slate-300">
                  <span id="err-name" class="hidden text-[11px] text-red-400 mt-0.5">Please enter your full name</span>
                </div>

                <!-- Mobile Phone -->
                <div>
                  <input type="tel" id="phone" name="phone" required placeholder="Mobile Number (SMS verification)" aria-label="Mobile Number"
                    class="w-full px-3.5 py-2.5 rounded bg-white text-slate-900 placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500 border border-slate-300">
                  <span id="err-phone" class="hidden text-[11px] text-red-400 mt-0.5">Please enter a valid phone number</span>
                </div>

                <!-- Email -->
                <div>
                  <input type="email" id="email" name="email" required placeholder="Email Address (Floor plan delivery)" aria-label="Email Address"
                    class="w-full px-3.5 py-2.5 rounded bg-white text-slate-900 placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500 border border-slate-300">
                  <span id="err-email" class="hidden text-[11px] text-red-400 mt-0.5">Please enter a valid email address</span>
                </div>

                <!-- Mortgage Pre-Approval -->
                <div>
                  <label class="block text-[11px] text-slate-300 mb-1">Are you pre-approved for a mortgage?</label>
                  <select id="mortgagePreApproval" name="mortgagePreApproval" aria-label="Mortgage status"
                    class="w-full px-3 py-2 rounded bg-white text-slate-800 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-500 border border-slate-300 cursor-pointer">
                    <option value="Yes - Pre-Approved">Yes - Pre-Approved</option>
                    <option value="Cash Buyer">Cash Buyer</option>
                    <option value="Working with Lender">Working with a Lender</option>
                    <option value="Need Financing Assistance">Need Financing Assistance ($15K Credit)</option>
                  </select>
                </div>

                <input type="hidden" id="preferredSlot" name="preferredSlot" value="">

                <!-- Submit CTA -->
                <button type="submit" id="btn-submit"
                  class="w-full py-3 px-4 rounded bg-terracotta-500 hover:bg-terracotta-600 active:bg-terracotta-700 text-white font-bold text-xs sm:text-sm uppercase tracking-wider transition shadow-md flex items-center justify-center">
                  SCHEDULE PRIVATE SHOWING &amp; GET DETAILS
                </button>

                <!-- TCPA Disclaimer -->
                <p class="text-[9.5px] text-slate-400 text-center leading-tight pt-1">
                  By submitting, you consent to receive calls and texts from Boston Premier Living. TCPA compliant. Reply STOP to unsubscribe.
                </p>
              </form>
            </div>
          </div>

          <!-- Right Column: Property Visual & 3D Tour Overlay -->
          <div class="lg:col-span-7 w-full">
            <div class="relative w-full rounded-2xl overflow-hidden shadow-lg border border-slate-200 bg-slate-900 group aspect-[4/3] sm:aspect-[16/12]">
              
              <!-- Daylight Image -->
              <img id="hero-img-day" src="{hero_day}" alt="976 Broadway Boston Turnkey Home"
                class="absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 z-10 opacity-100">

              <!-- Twilight Image -->
              <img id="hero-img-twi" src="{hero_twi}" alt="976 Broadway Boston Turnkey Home Twilight"
                class="absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 z-0 opacity-0">

              <!-- Day / Twilight Switcher -->
              <div class="absolute top-3 right-3 z-20">
                <div class="inline-flex p-0.5 bg-black/60 backdrop-blur-sm rounded-full border border-white/20">
                  <button type="button" id="btn-day" onclick="setHeroMode('day')"
                    class="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-white text-navy-900 transition">
                    ☀️ Day
                  </button>
                  <button type="button" id="btn-twi" onclick="setHeroMode('twilight')"
                    class="px-2.5 py-0.5 rounded-full text-[10px] font-semibold text-slate-300 hover:text-white transition">
                    🌙 Twilight
                  </button>
                </div>
              </div>

              <!-- 3D Virtual Tour Button matching mockup -->
              <div class="absolute inset-0 z-20 flex flex-col items-center justify-center p-4">
                <button type="button" onclick="openGallery()" class="group/btn flex flex-col items-center justify-center space-y-2 hover:scale-105 transition-transform">
                  <div class="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white/95 text-navy-900 shadow-2xl flex items-center justify-center group-hover/btn:bg-white transition">
                    <svg class="w-6 h-6 sm:w-7 sm:h-7 ml-1 fill-navy-900 text-navy-900" viewBox="0 0 24 24">
                      <polygon points="5 3 19 12 5 21 5 3"/>
                    </svg>
                  </div>
                  <div class="bg-navy-900/90 text-white text-xs sm:text-sm font-semibold px-4 py-1.5 rounded-md shadow-lg border border-white/20 backdrop-blur-sm">
                    Take a 3D Virtual Tour
                  </div>
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- 3. QUICK SPECS RIBBON (Exact Mockup Match) -->
    <div class="w-full bg-navy-900 text-white py-5 px-4">
      <div class="max-w-4xl mx-auto flex flex-wrap items-center justify-around gap-6 sm:gap-8 text-center">
        <!-- 3 Bedrooms -->
        <div class="flex flex-col items-center space-y-1.5">
          <svg class="w-5 h-5 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
          </svg>
          <span class="font-sans font-medium text-xs sm:text-sm text-slate-100 tracking-wide">3 Bedrooms</span>
        </div>

        <!-- 2.5 Bathrooms -->
        <div class="flex flex-col items-center space-y-1.5">
          <svg class="w-5 h-5 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75" d="M4 14h16a2 2 0 012 2v2a2 2 0 01-2 2H4a2 2 0 01-2-2v-2a2 2 0 012-2zM4 14V6a2 2 0 012-2h4a2 2 0 012 2v8"/>
          </svg>
          <span class="font-sans font-medium text-xs sm:text-sm text-slate-100 tracking-wide">2.5 Bathrooms</span>
        </div>

        <!-- 2,592 Sq Ft -->
        <div class="flex flex-col items-center space-y-1.5">
          <svg class="w-5 h-5 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"/>
          </svg>
          <span class="font-sans font-medium text-xs sm:text-sm text-slate-100 tracking-wide">2,592 Sq Ft</span>
        </div>

        <!-- 2 Car Garage -->
        <div class="flex flex-col items-center space-y-1.5">
          <svg class="w-5 h-5 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75" d="M8 17h.01M16 17h.01M5 11l2-5h10l2 5M5 11h14v6a2 2 0 01-2 2H7a2 2 0 01-2-2v-6z"/>
          </svg>
          <span class="font-sans font-medium text-xs sm:text-sm text-slate-100 tracking-wide">2 Car Garage</span>
        </div>
      </div>
    </div>

    <!-- 4. INTERIOR & LUXURY UPGRADES (Exact Mockup Match) -->
    <section class="py-16 sm:py-20 bg-white">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-center text-navy-900 tracking-tight mb-12">
          Interior &amp; Luxury Upgrades
        </h2>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <!-- Card 1: Chef's Kitchen -->
          <div class="flex flex-col group cursor-pointer" onclick="openGallery(0)">
            <div class="relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 shadow-sm border border-slate-200 mb-4">
              <img src="{kitchen}" alt="Chef's Kitchen" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
            </div>
            <h3 class="font-serif font-bold text-lg text-navy-900 mb-1.5 group-hover:text-terracotta-600 transition-colors">
              Chef's Kitchen
            </h3>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Cocina moderna con encimera de cuarzo, isla de desayuno y gabinetes shaker blancos de cierre suave.
            </p>
          </div>

          <!-- Card 2: Bright Living Spaces -->
          <div class="flex flex-col group cursor-pointer" onclick="openGallery(1)">
            <div class="relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 shadow-sm border border-slate-200 mb-4">
              <img src="{living}" alt="Bright Living Spaces" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
            </div>
            <h3 class="font-serif font-bold text-lg text-navy-900 mb-1.5 group-hover:text-terracotta-600 transition-colors">
              Bright Living Spaces
            </h3>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Bright living spaces with expansive layout, rich hardwood floors, and generous natural daylight.
            </p>
          </div>

          <!-- Card 3: Private Owner Suite -->
          <div class="flex flex-col group cursor-pointer" onclick="openGallery(2)">
            <div class="relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 shadow-sm border border-slate-200 mb-4">
              <img src="{bedroom}" alt="Private Primary Suite" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
            </div>
            <h3 class="font-serif font-bold text-lg text-navy-900 mb-1.5 group-hover:text-terracotta-600 transition-colors">
              Private Primary Suite
            </h3>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Private sanctuary with plush carpeting, serene window views, walk-in closet, and spa ensuite bathroom.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- 5. IN-DEPTH PROPERTY LAYOUT (Exact Mockup Match) -->
    <section class="py-16 sm:py-20 bg-cream-50 border-t border-slate-100">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-center text-navy-900 tracking-tight mb-12">
          In-Depth Property Layout
        </h2>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-8">
          <!-- Left: Open-Concept Dining & Living Room Layout -->
          <div class="relative aspect-[4/3] rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-sm group">
            <img src="{dinner}" alt="Open-Concept Dining and Living Layout" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
            <div class="absolute top-3 left-3 bg-navy-900/90 text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-md backdrop-blur-sm border border-white/20">
              Open-Concept Layout Flow
            </div>
            <div class="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 text-white">
              <p class="text-sm font-bold font-serif">Dining &amp; Social Living Area</p>
              <p class="text-xs text-slate-200">Seamless fluid connection between chef&apos;s kitchen, dining room, and family spaces.</p>
            </div>
          </div>

          <!-- Right: Boston Map with Transit -->
          <div class="relative aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-slate-900">
            <div class="absolute inset-0 bg-gradient-to-br from-sky-100 via-blue-50 to-slate-100 p-6 flex flex-col justify-between">
              <div class="flex justify-between items-start">
                <div class="bg-white/95 px-3 py-1.5 rounded-lg shadow-sm border border-slate-200 text-xs font-bold text-navy-900 flex items-center">
                  <span class="w-2.5 h-2.5 rounded-full bg-terracotta-500 mr-2"></span>
                  976 Broadway (Colonial)
                </div>
                <div class="bg-emerald-600 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
                  Boston Commuter Line
                </div>
              </div>

              <!-- Transit Pins -->
              <div class="grid grid-cols-2 gap-3 text-xs bg-white/90 backdrop-blur-sm p-4 rounded-xl border border-slate-200 shadow-sm">
                <div>
                  <span class="block font-bold text-navy-900">🚆 MBTA Commuter Rail</span>
                  <span class="text-[10px] text-slate-500">Express to Boston North Station</span>
                </div>
                <div>
                  <span class="block font-bold text-navy-900">🌳 Parks &amp; Golf Club</span>
                  <span class="text-[10px] text-slate-500">Bradford Country Club &amp; River</span>
                </div>
                <div>
                  <span class="block font-bold text-navy-900">🎓 Top Rated Schools</span>
                  <span class="text-[10px] text-slate-500">5 mins from property</span>
                </div>
                <div>
                  <span class="block font-bold text-navy-900">🍽️ Dining &amp; Retail</span>
                  <span class="text-[10px] text-slate-500">Downtown cafes &amp; Whole Foods</span>
                </div>
              </div>

              <div class="text-right">
                <span class="text-[10px] text-slate-500 font-medium bg-white/80 px-2 py-0.5 rounded">
                  Haverhill • Greater Boston Metro Area
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Button as in mockup -->
        <div class="flex justify-center md:justify-end">
          <a href="#schedule-tour" class="inline-flex items-center px-6 py-3 rounded-lg bg-terracotta-500 hover:bg-terracotta-600 text-white font-bold text-xs sm:text-sm uppercase tracking-wider transition shadow-md">
            Download Full Brochure &amp; Floor Plan
          </a>
        </div>
      </div>
    </section>

    <!-- 6. BOOK YOUR PRIVATE WALK-THROUGH & AGENT (Exact Mockup Match) -->
    <section class="py-16 sm:py-20 bg-white border-t border-slate-100">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <!-- Section Title -->
        <div class="text-center mb-10">
          <h2 class="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-navy-900 tracking-tight">
            Book Your Private Walk-Through
          </h2>
          <p class="mt-2 text-xs sm:text-sm text-slate-500">
            Select a date and time to meet our agent on-site
          </p>
        </div>

        <!-- Calendly Widget Card -->
        <div class="bg-white rounded-xl border border-slate-200 shadow-md overflow-hidden mb-16 flex flex-col md:flex-row">
          
          <!-- Left: Calendly Branding -->
          <div class="p-6 md:w-5/12 bg-slate-50 border-b md:border-b-0 md:border-r border-slate-200 flex flex-col justify-between">
            <div>
              <div class="flex items-center space-x-2 text-blue-600 font-bold text-lg mb-4">
                <div class="w-6 h-6 rounded-full border-2 border-blue-600 flex items-center justify-center text-xs">
                  C
                </div>
                <span>Calendly</span>
              </div>
              <h3 class="font-serif font-bold text-navy-900 text-base mb-1">
                Select a date and time to meet our agent on-site
              </h3>
              <p class="text-xs text-slate-500 mb-4">
                1-on-1 VIP walk-through with listing specialist Joel Rubiera.
              </p>
            </div>
            <div class="text-[11px] text-slate-400 font-medium">
              30 Min Walk-Through • 976 Broadway
            </div>
          </div>

          <!-- Right: Days & Time Slots Grid -->
          <div class="p-6 md:w-7/12">
            <!-- Days header -->
            <div class="grid grid-cols-4 gap-2 mb-4 text-center">
              <button type="button" onclick="selectDate('20', this)" class="date-btn py-2 px-1 rounded-lg text-slate-600 hover:bg-slate-100 font-medium transition">
                <span class="block text-[10px] uppercase text-slate-400">Thu</span>
                <span class="block text-sm">20</span>
              </button>
              <button type="button" onclick="selectDate('21', this)" class="date-btn py-2 px-1 rounded-lg bg-navy-900 text-white font-bold transition">
                <span class="block text-[10px] uppercase text-slate-400">Fri</span>
                <span class="block text-sm">21</span>
              </button>
              <button type="button" onclick="selectDate('22', this)" class="date-btn py-2 px-1 rounded-lg text-slate-600 hover:bg-slate-100 font-medium transition">
                <span class="block text-[10px] uppercase text-slate-400">Sat</span>
                <span class="block text-sm">22</span>
              </button>
              <button type="button" onclick="selectDate('23', this)" class="date-btn py-2 px-1 rounded-lg text-slate-600 hover:bg-slate-100 font-medium transition">
                <span class="block text-[10px] uppercase text-slate-400">Sun</span>
                <span class="block text-sm">23</span>
              </button>
            </div>

            <!-- Time Slots -->
            <div class="grid grid-cols-2 gap-2.5">
              <button type="button" onclick="selectTime('9:00 AM', this)" class="time-btn py-2 px-3 rounded-lg text-xs font-semibold border border-blue-200 text-blue-600 hover:bg-blue-50 transition text-center">
                9:00 AM
              </button>
              <button type="button" onclick="selectTime('11:00 AM', this)" class="time-btn py-2 px-3 rounded-lg text-xs font-semibold border bg-blue-600 text-white border-blue-600 shadow-sm transition text-center">
                11:00 AM
              </button>
              <button type="button" onclick="selectTime('1:00 PM', this)" class="time-btn py-2 px-3 rounded-lg text-xs font-semibold border border-blue-200 text-blue-600 hover:bg-blue-50 transition text-center">
                1:00 PM
              </button>
              <button type="button" onclick="selectTime('3:00 PM', this)" class="time-btn py-2 px-3 rounded-lg text-xs font-semibold border border-blue-200 text-blue-600 hover:bg-blue-50 transition text-center">
                3:00 PM
              </button>
              <button type="button" onclick="selectTime('5:00 PM', this)" class="time-btn py-2 px-3 rounded-lg text-xs font-semibold border border-blue-200 text-blue-600 hover:bg-blue-50 transition text-center">
                5:00 PM
              </button>
              <button type="button" onclick="selectTime('6:00 PM', this)" class="time-btn py-2 px-3 rounded-lg text-xs font-semibold border border-blue-200 text-blue-600 hover:bg-blue-50 transition text-center">
                6:00 PM
              </button>
            </div>

            <p class="text-[10px] text-slate-400 text-center mt-4">
              Click any slot to pre-fill showing date in the form above
            </p>
          </div>
        </div>

        <!-- Agent Testimonial & Trust Badges Row (Exact Mockup Match) -->
        <div class="pt-8 border-t border-slate-200 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <!-- Left: Agent Photo & Quote -->
          <div class="md:col-span-7 flex items-center space-x-4">
            <div class="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden bg-gradient-to-tr from-navy-900 to-slate-700 text-white font-serif font-black text-2xl flex items-center justify-center shrink-0 border border-slate-200 shadow-sm">
              JR
            </div>
            <div>
              <p class="font-serif italic text-xs sm:text-sm text-slate-700 leading-relaxed mb-1.5">
                "Excelente servicio en Boston con su constructora y con su profesional inmobiliario. Calidad turnkey y garantía asegurada."
              </p>
              <p class="font-bold text-navy-900 text-xs sm:text-sm">
                Joel Rubiera
              </p>
              <p className="text-[11px] text-slate-500">
                Agente Inmobiliario • Licensed Massachusetts Realtor
              </p>
            </div>
          </div>

          <!-- Right: Trust Badges -->
          <div class="md:col-span-5 flex flex-wrap items-center justify-start md:justify-end gap-5 opacity-80">
            <div class="flex flex-col items-center text-slate-700 text-center">
              <svg class="w-6 h-6 text-navy-900 mb-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
              </svg>
              <span class="text-[9px] uppercase font-bold tracking-tight">BUILDER WARRANTY</span>
              <span class="text-[8px] text-slate-400">6-Month Guarantee</span>
            </div>

            <div class="flex flex-col items-center text-slate-700 text-center">
              <span class="font-serif font-bold text-xs tracking-widest text-navy-900">REALTOR®</span>
              <span class="text-[9px] uppercase font-bold tracking-tight">GREATER BOSTON</span>
              <span class="text-[8px] text-slate-400">Board Member</span>
            </div>

            <div class="flex flex-col items-center text-slate-700 text-center">
              <svg class="w-6 h-6 text-navy-900 mb-0.5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L2 9.5V21h7v-6h6v6h7V9.5L12 2zm0 3.3l5.5 4.125V18.5h-2v-6H8.5v6h-2V9.425L12 5.3z"/>
              </svg>
              <span class="text-[9px] uppercase font-bold tracking-tight">EQUAL HOUSING</span>
              <span class="text-[8px] text-slate-400">Opportunity</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  </main>

  <!-- 7. FOOTER (Exact Mockup Match) -->
  <footer class="w-full bg-navy-900 text-slate-400 py-10 px-4 sm:px-8 border-t border-slate-800">
    <div class="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
      
      <!-- Left: Legal Text & TCPA Compliance -->
      <div class="text-left max-w-3xl space-y-2">
        <p class="text-[11px] leading-relaxed text-slate-300">
          <strong class="text-white">Boston Premier Living:</strong> 976 Broadway, Haverhill, MA 01832. Las dimensiones, planos arquitectónicos y representaciones son confiables pero deben ser verificadas de forma independiente. Sujeto a disponibilidad de inventario. Términos de consentimiento de privacidad: Al enviar el formulario autoriza el contacto por llamada o SMS (TCPA &amp; ADA compliance). Reply STOP to unsubscribe.
        </p>
        <div class="flex space-x-4 text-[11px] text-slate-400 pt-1">
          <span class="hover:text-white cursor-pointer">Privacy Policy</span>
          <span>•</span>
          <span class="hover:text-white cursor-pointer">Terms of Service</span>
        </div>
      </div>

      <!-- Right: Equal Housing Opportunity Icon -->
      <div class="flex items-center space-x-2 shrink-0">
        <svg class="w-10 h-10 text-white" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2L2 9.5V21h7v-6h6v6h7V9.5L12 2zm0 3.3l5.5 4.125V18.5h-2v-6H8.5v6h-2V9.425L12 5.3z"/>
        </svg>
        <span class="text-[10px] text-slate-300 font-bold uppercase tracking-wider block">
          Equal Housing<br>Opportunity
        </span>
      </div>

    </div>
  </footer>

  <!-- 8. MODAL 3D VIRTUAL TOUR & PHOTO GALLERY LIGHTBOX -->
  <div id="galleryModal" class="hidden fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-between text-white">
    <div class="p-4 sm:px-8 flex justify-between items-center border-b border-white/10 bg-navy-950/80">
      <div>
        <span class="text-[10px] uppercase tracking-widest text-amber-400 font-bold block">
          3D Virtual Tour &amp; Architectural Renders
        </span>
        <h3 class="font-serif font-bold text-base sm:text-lg text-white">
          976 Broadway, Boston Metro (Colonial)
        </h3>
      </div>
      <button type="button" onclick="closeGallery()" class="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition">
        ✕
      </button>
    </div>

    <div class="relative flex-1 flex items-center justify-center p-4 sm:p-8">
      <button type="button" onclick="prevModalImg()" class="absolute left-4 sm:left-8 z-30 p-3 rounded-full bg-black/50 hover:bg-black/80 text-white backdrop-blur-md transition">
        ❮
      </button>

      <div class="relative w-full max-w-4xl h-[55vh] sm:h-[65vh] rounded-xl overflow-hidden shadow-2xl bg-black border border-white/15 flex items-center justify-center">
        <img id="modalMainImg" src="" alt="Property render" class="max-w-full max-h-full object-contain">
      </div>

      <button type="button" onclick="nextModalImg()" class="absolute right-4 sm:right-8 z-30 p-3 rounded-full bg-black/50 hover:bg-black/80 text-white backdrop-blur-md transition">
        ❯
      </button>
    </div>

    <div class="p-4 sm:px-8 border-t border-white/10 bg-navy-950/80 text-center">
      <p id="modalCaption" class="text-sm font-semibold text-slate-200 mb-2"></p>
      <div id="modalThumbnails" class="flex space-x-2 overflow-x-auto justify-center max-w-4xl mx-auto py-1"></div>
    </div>
  </div>

  <!-- SCRIPTING (Vanilla JS for 100% self-contained standalone execution) -->
  <script>
    const galleryItems = [
      {{ src: '{kitchen}', title: "Chef's Kitchen with Quartz Breakfast Island" }},
      {{ src: '{living}', title: "Expansive Bright Family Living Room" }},
      {{ src: '{bedroom}', title: "Primary Owner's Sanctuary Suite" }},
      {{ src: '{dinner}', title: "Formal Dining & Entertaining Area" }},
      {{ src: '{bath}', title: "Ensuite Master Bathroom Vanity" }},
      {{ src: '{hero_day}', title: "Colonial Exterior Front Elevation (Daylight)" }},
      {{ src: '{hero_twi}', title: "Colonial Exterior Front Elevation (Twilight)" }},
      {{ src: '{family_room}', title: "Sunlit Family Room & Garden Patio View" }},
      {{ src: '{entrance}', title: "Grand Front Foyer & Staircase" }},
      {{ src: '{garage}', title: "Attached 2-Car Drive-In Garage" }}
    ];

    let currentModalIdx = 0;

    function openGallery(idx = 0) {{
      currentModalIdx = idx;
      updateModal();
      document.getElementById('galleryModal').classList.remove('hidden');
    }}

    function closeGallery() {{
      document.getElementById('galleryModal').classList.add('hidden');
    }}

    function updateModal() {{
      const item = galleryItems[currentModalIdx];
      document.getElementById('modalMainImg').src = item.src;
      document.getElementById('modalCaption').innerText = (currentModalIdx + 1) + " / " + galleryItems.length + " • " + item.title;
      
      const thumbContainer = document.getElementById('modalThumbnails');
      thumbContainer.innerHTML = '';
      galleryItems.forEach((g, i) => {{
        const btn = document.createElement('button');
        btn.className = "w-12 h-9 rounded overflow-hidden shrink-0 border-2 " + (i === currentModalIdx ? "border-terracotta-500 scale-105" : "border-transparent opacity-60 hover:opacity-100");
        btn.onclick = () => {{ currentModalIdx = i; updateModal(); }};
        const img = document.createElement('img');
        img.src = g.src;
        img.className = "w-full h-full object-cover";
        btn.appendChild(img);
        thumbContainer.appendChild(btn);
      }});
    }}

    function prevModalImg() {{
      currentModalIdx = (currentModalIdx === 0) ? galleryItems.length - 1 : currentModalIdx - 1;
      updateModal();
    }}

    function nextModalImg() {{
      currentModalIdx = (currentModalIdx === galleryItems.length - 1) ? 0 : currentModalIdx + 1;
      updateModal();
    }}

    // Day / Twilight Switcher
    function setHeroMode(mode) {{
      const dayImg = document.getElementById('hero-img-day');
      const twiImg = document.getElementById('hero-img-twi');
      const dayBtn = document.getElementById('btn-day');
      const twiBtn = document.getElementById('btn-twi');

      if (mode === 'day') {{
        dayImg.classList.add('opacity-100', 'z-10');
        dayImg.classList.remove('opacity-0', 'z-0');
        twiImg.classList.add('opacity-0', 'z-0');
        twiImg.classList.remove('opacity-100', 'z-10');
        dayBtn.className = "px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-white text-navy-900 transition";
        twiBtn.className = "px-2.5 py-0.5 rounded-full text-[10px] font-semibold text-slate-300 hover:text-white transition";
      }} else {{
        twiImg.classList.add('opacity-100', 'z-10');
        twiImg.classList.remove('opacity-0', 'z-0');
        dayImg.classList.add('opacity-0', 'z-0');
        dayImg.classList.remove('opacity-100', 'z-10');
        twiBtn.className = "px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-navy-900 text-white transition";
        dayBtn.className = "px-2.5 py-0.5 rounded-full text-[10px] font-semibold text-slate-300 hover:text-white transition";
      }}
    }}

    // Calendly selection
    let selectedDate = '21';
    let selectedTime = '11:00 AM';

    function selectDate(d, btn) {{
      selectedDate = d;
      document.querySelectorAll('.date-btn').forEach(b => {{
        b.className = "date-btn py-2 px-1 rounded-lg text-slate-600 hover:bg-slate-100 font-medium transition";
      }});
      btn.className = "date-btn py-2 px-1 rounded-lg bg-navy-900 text-white font-bold transition";
      updateSelectedSlot();
    }}

    function selectTime(t, btn) {{
      selectedTime = t;
      document.querySelectorAll('.time-btn').forEach(b => {{
        b.className = "time-btn py-2 px-3 rounded-lg text-xs font-semibold border border-blue-200 text-blue-600 hover:bg-blue-50 transition text-center";
      }});
      btn.className = "time-btn py-2 px-3 rounded-lg text-xs font-semibold border bg-blue-600 text-white border-blue-600 shadow-sm transition text-center";
      updateSelectedSlot();
      
      const el = document.getElementById('schedule-tour');
      if (el) el.scrollIntoView({{ behavior: 'smooth' }});
    }}

    function updateSelectedSlot() {{
      const slot = "Nov " + selectedDate + " at " + selectedTime;
      document.getElementById('preferredSlot').value = slot;
    }}
    updateSelectedSlot();

    // Form submission
    async function handleFormSubmit(e) {{
      e.preventDefault();
      
      const name = document.getElementById('fullName').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const email = document.getElementById('email').value.trim();
      const preApproval = document.getElementById('mortgagePreApproval').value;
      const slot = document.getElementById('preferredSlot').value;
      const honeypot = document.getElementById('company_website').value;

      let valid = true;
      if (!name) {{
        document.getElementById('err-name').classList.remove('hidden');
        valid = false;
      }} else {{
        document.getElementById('err-name').classList.add('hidden');
      }}

      if (!phone || phone.length < 7) {{
        document.getElementById('err-phone').classList.remove('hidden');
        valid = false;
      }} else {{
        document.getElementById('err-phone').classList.add('hidden');
      }}

      if (!email || !email.includes('@')) {{
        document.getElementById('err-email').classList.remove('hidden');
        valid = false;
      }} else {{
        document.getElementById('err-email').classList.add('hidden');
      }}

      if (!valid) return;

      const submitBtn = document.getElementById('btn-submit');
      submitBtn.disabled = true;
      submitBtn.innerText = "Securing Private Showing...";

      try {{
        await fetch('/api/lead', {{
          method: 'POST',
          headers: {{ 'Content-Type': 'application/json' }},
          body: JSON.stringify({{
            fullName: name,
            phone: phone,
            email: email,
            mortgagePreApproval: preApproval,
            preferredDate: slot,
            honeypot: honeypot,
            source: 'Standalone HTML'
          }})
        }});
      }} catch (err) {{
        console.log("Offline or cross-device mode");
      }}

      document.getElementById('leadForm').classList.add('hidden');
      document.getElementById('form-success').classList.remove('hidden');
      document.getElementById('success-buyer-name').innerText = name;
      document.getElementById('success-buyer-phone').innerText = phone;
      document.getElementById('success-tour-slot').innerText = slot;
    }}

    function resetForm() {{
      document.getElementById('leadForm').reset();
      document.getElementById('leadForm').classList.remove('hidden');
      document.getElementById('form-success').classList.add('hidden');
      const submitBtn = document.getElementById('btn-submit');
      submitBtn.disabled = false;
      submitBtn.innerText = "SCHEDULE PRIVATE SHOWING & GET DETAILS";
    }}

    document.addEventListener('keydown', (e) => {{
      if (e.key === 'Escape') closeGallery();
      if (e.key === 'ArrowLeft') prevModalImg();
      if (e.key === 'ArrowRight') nextModalImg();
    }});
  </script>
</body>
</html>
"""

downloads_path = r"C:\Users\kmbb1\Downloads\landing-boston-976-broadway.html"
with open(downloads_path, "w", encoding="utf-8") as f:
    f.write(html_content)
print(f"Generated optimized HTML in Downloads: {downloads_path} ({os.path.getsize(downloads_path)/1024:.1f} KB)")

public_path = r"C:\Users\kmbb1\.gemini\antigravity\scratch\boston-luxury-home\public\landing-standalone.html"
with open(public_path, "w", encoding="utf-8") as f:
    f.write(html_content)
print(f"Generated optimized HTML in public: {public_path} ({os.path.getsize(public_path)/1024:.1f} KB)")

brain_path = r"C:\Users\kmbb1\.gemini\antigravity\brain\264e7bbb-9475-44a8-8530-6c10dce3e943\landing-boston-976-broadway.html"
with open(brain_path, "w", encoding="utf-8") as f:
    f.write(html_content)
print(f"Generated optimized HTML in brain: {brain_path} ({os.path.getsize(brain_path)/1024:.1f} KB)")

print("OPTIMIZATION COMPLETE!")
