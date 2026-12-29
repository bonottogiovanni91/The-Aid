import { Link } from "wouter";
import { ArrowRight, Baby, UserRound, Sparkles, Star, ShieldCheck, Clock } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

// Hero Images (Unsplash)
// Baby: https://images.unsplash.com/photo-1596906660166-2ae702652b3c?q=80&w=2070&auto=format&fit=crop
// Elder: https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=1968&auto=format&fit=crop
// Cleaner: https://images.unsplash.com/photo-1581578731117-10d52143b0e8?q=80&w=2070&auto=format&fit=crop

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-24 lg:pt-32 lg:pb-40">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-primary/5 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-secondary/5 rounded-full blur-3xl -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6 border border-primary/20">
              Trusted by 10,000+ families
            </span>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-foreground tracking-tight mb-6">
              Find the most suitable solution <br/>
              <span className="text-primary relative inline-block">
                to care for your home or the people you love
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-secondary/30" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                </svg>
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
              Connect with vetted local professionals for childcare, senior care, and home cleaning. Simple, safe, and stress-free.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/api/login">
                <Button data-testid="button-join-caregiver" size="lg" className="h-14 px-8 text-lg rounded-full shadow-xl shadow-primary/25 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
                  Join as a Caregiver
                </Button>
              </a>
              <Link href="/providers">
                <Button data-testid="button-find-provider" variant="outline" size="lg" className="h-14 px-8 text-lg rounded-full border-2 hover:bg-accent hover:text-accent-foreground transition-all duration-300">
                  Find a Provider
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-display font-bold mb-4">What help do you need today?</h2>
            <p className="text-muted-foreground">Select a category to browse top-rated professionals near you.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Babysitter Card */}
            <Link href="/providers?role=babysitter">
              <motion.div 
                whileHover={{ y: -8 }}
                className="group relative h-[400px] rounded-3xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
                {/* https://unsplash.com/photos/woman-carrying-baby-while-standing-near-green-leaf-plants-during-daytime-h2_3L9y6s_k */}
                <img 
                  src="https://images.unsplash.com/photo-1596906660166-2ae702652b3c?q=80&w=2070&auto=format&fit=crop"
                  alt="Babysitter"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute bottom-0 left-0 p-8 z-20 w-full">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center mb-4 text-white border border-white/30">
                    <Baby className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">Babysitters</h3>
                  <div className="flex items-center justify-between">
                    <p className="text-white/80 text-sm">Trusted childcare for your little ones</p>
                    <div className="bg-white/20 p-2 rounded-full hover:bg-white/40 transition-colors">
                      <ArrowRight className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </div>
              </motion.div>
            </Link>

            {/* Caregiver Card */}
            <Link href="/providers?role=caregiver">
              <motion.div 
                whileHover={{ y: -8 }}
                className="group relative h-[400px] rounded-3xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
                {/* https://unsplash.com/photos/woman-in-white-long-sleeve-shirt-smiling-beside-woman-in-gray-crew-neck-t-shirt-T1X6nFMakxo */}
                <img 
                  src="https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=1968&auto=format&fit=crop"
                  alt="Caregiver"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute bottom-0 left-0 p-8 z-20 w-full">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center mb-4 text-white border border-white/30">
                    <UserRound className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">Caregivers</h3>
                  <div className="flex items-center justify-between">
                    <p className="text-white/80 text-sm">Compassionate support for seniors</p>
                    <div className="bg-white/20 p-2 rounded-full hover:bg-white/40 transition-colors">
                      <ArrowRight className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </div>
              </motion.div>
            </Link>

            {/* Cleaner Card */}
            <Link href="/providers?role=cleaner">
              <motion.div 
                whileHover={{ y: -8 }}
                className="group relative h-[400px] rounded-3xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
                {/* https://unsplash.com/photos/person-holding-spray-bottle-and-rag-cleaning-window-t1X6nFMakxo */}
                <img 
                  src="https://images.unsplash.com/photo-1581578731117-10d52143b0e8?q=80&w=2070&auto=format&fit=crop"
                  alt="House Cleaner"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute bottom-0 left-0 p-8 z-20 w-full">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center mb-4 text-white border border-white/30">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">House Cleaners</h3>
                  <div className="flex items-center justify-between">
                    <p className="text-white/80 text-sm">Sparkling clean homes, every time</p>
                    <div className="bg-white/20 p-2 rounded-full hover:bg-white/40 transition-colors">
                      <ArrowRight className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </div>
              </motion.div>
            </Link>
          </div>
        </div>
      </section>

      {/* Features / Trust Signals */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mb-6 text-primary">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">Fully Vetted Pros</h3>
              <p className="text-muted-foreground">Every provider undergoes strict background checks and interview processes.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-yellow-100 flex items-center justify-center mb-6 text-yellow-600">
                <Star className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">Top Rated</h3>
              <p className="text-muted-foreground">Read verified reviews from other families to find the perfect match.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-6 text-green-600">
                <Clock className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">Last-Minute Help</h3>
              <p className="text-muted-foreground">Need help now? Find providers available for immediate booking.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
