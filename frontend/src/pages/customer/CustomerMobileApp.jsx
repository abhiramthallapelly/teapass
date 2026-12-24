import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { MobileHeader } from '../../components/mobile/MobileHeader';
import { MobileNavBar } from '../../components/mobile/MobileNavBar';
import { MobilePassScreen } from '../../components/mobile/MobilePassScreen';
import { MobileDiscoverScreen } from '../../components/mobile/MobileDiscoverScreen';
import { MobilePlansScreen } from '../../components/mobile/MobilePlansScreen';
import { MobileActivityScreen } from '../../components/mobile/MobileActivityScreen';
import { MobileProfileScreen } from '../../components/mobile/MobileProfileScreen';
import { RazorpayCheckoutModal } from '../../components/customer/RazorpayCheckoutModal';
import { DemoSwitcherModal } from '../../components/common/DemoSwitcherModal';
import { X } from 'lucide-react';

export const CustomerMobileApp = ({ inFrame = false }) => {
  const [activeTab, setActiveTab] = useState('pass');
  const [dashboard, setDashboard] = useState(null);
  const [isSwitcherOpen, setIsSwitcherOpen] = useState(false);
  const [selectedPlanForCheckout, setSelectedPlanForCheckout] = useState(null);
  const [selectedStallDetail, setSelectedStallDetail] = useState(null);
  const [stallPlans, setStallPlans] = useState([]);

  const fetchDashboard = async () => {
    try {
      const res = await api.get('/customer/dashboard');
      setDashboard(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const handleSelectStall = async (stall) => {
    setSelectedStallDetail(stall);
    try {
      const res = await api.get(`/plans/stall/${stall.id}`);
      setStallPlans(res.data);
    } catch (e) {
      console.error(e);
    }
  };

  const activeCard = dashboard?.digitalCard;

  return (
    <div
      className={`${
        inFrame ? 'h-full w-full' : 'h-[100dvh] w-full max-w-md mx-auto shadow-2xl border-x border-[#063C32]/12'
      } bg-[#F5F0E6] relative flex flex-col overflow-hidden`}
    >
      <MobileHeader
        onOpenSwitcher={() => setIsSwitcherOpen(true)}
        activeSubBalance={dashboard?.remainingTeaBalance}
        inFrame={inFrame}
      />

      <main className="flex-1 min-h-0 overflow-y-auto overscroll-contain">
        {activeTab === 'pass' && (
          <MobilePassScreen
            card={activeCard}
            onSelectTab={(tab) => setActiveTab(tab)}
            onRefresh={fetchDashboard}
          />
        )}
        {activeTab === 'discover' && <MobileDiscoverScreen onSelectStall={handleSelectStall} />}
        {activeTab === 'plans' && (
          <MobilePlansScreen onSelectPlanForCheckout={(plan) => setSelectedPlanForCheckout(plan)} />
        )}
        {activeTab === 'activity' && <MobileActivityScreen />}
        {activeTab === 'profile' && (
          <MobileProfileScreen onOpenSwitcher={() => setIsSwitcherOpen(true)} />
        )}
      </main>

      <MobileNavBar activeTab={activeTab} onChangeTab={setActiveTab} inFrame={inFrame} />

      {/* Stall Detail Bottom Sheet */}
      {selectedStallDetail && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#021511]/75 backdrop-blur-xs">
          <div className="bg-[#FAF7F0] rounded-t-[32px] max-w-md w-full p-5 space-y-4 max-h-[85vh] overflow-y-auto shadow-2xl border-t border-[#D6B46A]/45">
            <div className="w-10 h-1 bg-[#063C32]/20 rounded-full mx-auto -mt-1 mb-2" />
            <div className="flex items-center justify-between border-b border-[#063C32]/10 pb-3">
              <div>
                <h4 className="font-extrabold text-[#031F1A] text-base">{selectedStallDetail.name}</h4>
                <p className="text-[11px] text-[#141917]/55">
                  {selectedStallDetail.address}, {selectedStallDetail.city}
                </p>
              </div>
              <button
                onClick={() => setSelectedStallDetail(null)}
                className="p-2 text-[#063C32]/60 hover:text-[#031F1A] rounded-full cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2.5">
              <span className="text-[10px] font-bold text-[#063C32]/55 uppercase tracking-[0.2em]">
                Available Monthly Passes
              </span>
              {stallPlans.length === 0 ? (
                <p className="text-xs text-[#141917]/45 py-3">No active plans found.</p>
              ) : (
                stallPlans.map((p) => (
                  <div
                    key={p.id}
                    className="p-4 rounded-2xl border border-[#063C32]/12 bg-white flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <h5 className="font-extrabold text-[#031F1A] text-xs">{p.name}</h5>
                        <span className="text-[9px] font-bold px-2 py-0.5 bg-[#063C32] text-[#F0DFB0] rounded-full">
                          {p.savingsPercentage}% OFF
                        </span>
                      </div>
                      <p className="text-[11px] text-[#141917]/55 mt-0.5">
                        {p.totalCups} Cups • Max {p.dailyLimit}/day
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="font-mono-num text-sm font-extrabold text-[#063C32] block">₹{p.discountedPrice}</span>
                      <button
                        onClick={() => {
                          setSelectedPlanForCheckout(p);
                          setSelectedStallDetail(null);
                        }}
                        className="mt-1 px-3.5 py-1.5 rounded-full bg-[#063C32] text-[#F5F0E6] text-[11px] font-bold cursor-pointer"
                      >
                        Buy
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      <RazorpayCheckoutModal
        plan={selectedPlanForCheckout}
        isOpen={!!selectedPlanForCheckout}
        onClose={() => setSelectedPlanForCheckout(null)}
        onSuccess={() => {
          fetchDashboard();
          setActiveTab('pass');
        }}
      />

      <DemoSwitcherModal isOpen={isSwitcherOpen} onClose={() => setIsSwitcherOpen(false)} />
    </div>
  );
};
