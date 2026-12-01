import { Link } from "react-router-dom";
import { Shield } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg-subtle mt-24">
      <div className="container-content py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-6 h-6 rounded-md bg-accent flex items-center justify-center">
                <Shield size={12} className="text-white" strokeWidth={2.2} />
              </div>
              <div className="text-sm font-semibold text-text-primary tracking-tight">
                FakeGuard
              </div>
            </div>
            <p className="text-[13px] text-text-secondary leading-relaxed max-w-md">
              Quantum-inspired machine learning for Instagram account
              integrity. A final-year engineering research project.
            </p>
          </div>

          {/* Links */}
          <div>
            <div className="eyebrow mb-3">Product</div>
            <ul className="space-y-2 text-[13px]">
              <li>
                <Link
                  to="/analyze"
                  className="text-text-secondary hover:text-text-primary transition-colors"
                >
                  Analyze Account
                </Link>
              </li>
              <li>
                <Link
                  to="/model"
                  className="text-text-secondary hover:text-text-primary transition-colors"
                >
                  Model Performance
                </Link>
              </li>
              <li>
                <Link
                  to="/insights"
                  className="text-text-secondary hover:text-text-primary transition-colors"
                >
                  Data Insights
                </Link>
              </li>
            </ul>
          </div>

          {/* Links */}
          <div>
            <div className="eyebrow mb-3">Research</div>
            <ul className="space-y-2 text-[13px]">
              <li>
                <Link
                  to="/technology"
                  className="text-text-secondary hover:text-text-primary transition-colors"
                >
                  Technology
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-text-secondary hover:text-text-primary transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <a
                  href="https://fakeguard-fj8i.onrender.com"
                  target="_blank"
                  rel="noreferrer"
                  className="text-text-secondary hover:text-text-primary transition-colors"
                >
                  API Docs
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="divider mt-10 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="text-2xs text-text-muted">
            © 2026 FakeGuard · Final Year Project
          </div>
          <div className="text-2xs text-text-muted">
            Model-based assessments. Not definitive proof.
          </div>
        </div>
      </div>
    </footer>
  );
}