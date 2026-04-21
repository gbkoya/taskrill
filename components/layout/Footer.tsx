import Image from "next/image";

export function Footer() {
    return (
        <footer className="py-8 px-6 md:px-16 border-t border-white/5">
            <div className="mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                <Image
                                src="/images/taskrill_logo.png"
                                alt="Taskrill"
                                width={80}
                                height={20}
                                className="font-display font-bold tracking-tight"
                                priority
                            />
                <p className="text-slate-600 text-sm">© {new Date().getFullYear()} Taskrill. All rights reserved.</p>
                <div className="flex gap-6 text-sm text-slate-600">
                    <a href="#" className="hover:text-white transition-colors">Privacy</a>
                    <a href="#" className="hover:text-white transition-colors">Terms</a>
                    <a href="#" className="hover:text-white transition-colors">Contact</a>
                </div>
            </div>
        </footer>
    );
}