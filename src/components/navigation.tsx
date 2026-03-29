import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import {
  type SpeechRecognitionEvent,
  type SpeechRecognitionErrorEvent,
} from "@repo/common-utils/types";

const translate = "/assets/translate.png";
const down_arrow = "/assets/downarrow.png";

import mpcblogonew from "/assets/mpcblogofinalnew.png";
const down_arrow_black = "/assets/blackdownarrow.svg";
import { useNavigate, Link } from "@tanstack/react-router";
import { useLanguage } from "../context/LanguageContext";

type MenuItem = {
  label: string;
  path?: string;
  url?: string;
  hasDropdown?: boolean;
  hasPdf?: boolean;
  children?: MenuItem[];
};

type MenuResponse = {
  menu: MenuItem[];
};

const CMS_BACKEND_URL =
  import.meta.env.VITE_CMS_BACKEND_URL || "http://localhost:3001";

const isExternalLink = (target?: string) =>
  !!target && /^https?:\/\//i.test(target);

function NavBar() {
  const { language, setLanguage } = useLanguage();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [menuData, setMenuData] = useState<MenuItem[]>([]);
  const [menuError, setMenuError] = useState<string | null>(null);
  const [isMenuLoading, setIsMenuLoading] = useState(false);
  const [activeDropdownLabel, setActiveDropdownLabel] = useState<string | null>(
    null
  );
  const [activeSubDropdownLabel, setActiveSubDropdownLabel] = useState<
    string | null
  >(null);
  const [subDropdownPos, setSubDropdownPos] = useState<{ top: number; left: number } | null>(null);
  const [subDropdownItems, setSubDropdownItems] = useState<MenuItem[]>([]);

  // Voice Search State
  const [searchText, setSearchText] = useState("");
  const [interimText, setInterimText] = useState("");
  const [isListening, setIsListening] = useState(false);
  const isListeningRef = useRef(isListening);
  const searchTextRef = useRef(searchText); // Track current text to append to

  useEffect(() => {
    isListeningRef.current = isListening;
  }, [isListening]);

  useEffect(() => {
    searchTextRef.current = searchText;
  }, [searchText]);

  useEffect(() => {
    if (!isListening) {
      setInterimText("");
      return;
    }

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert(
        "Your browser does not support voice search. Please use Google Chrome or Edge."
      );
      setIsListening(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = language === "Marathi" ? "mr-IN" : "en-US";
    recognition.interimResults = true;
    recognition.continuous = true;

    // Store the text present BEFORE this specific recognition session started
    // This makes our update logic idempotent within a session: Base + Current Transcript
    let sessionBaseText = searchTextRef.current;

    recognition.onstart = () => {
      console.log("Voice recognition started");
      sessionBaseText = searchTextRef.current;
    };

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      // Reconstruct the full transcript for THIS session from scratch
      let sessionFinalTranscript = "";
      let sessionInterimTranscript = "";

      for (let i = 0; i < event.results.length; i++) {
        const result = event.results[i];
        const transcript = result[0].transcript;
        if (result.isFinal) {
          sessionFinalTranscript += transcript + " ";
        } else {
          sessionInterimTranscript += transcript;
        }
      }

      // Update state: Start with base text (trimmed) + space + new final transcript
      setSearchText(() => {
        const base = sessionBaseText.trim();
        const newContent = sessionFinalTranscript.trim();
        if (!base) return newContent;
        if (!newContent) return base;
        return base + " " + newContent;
      });

      setInterimText(sessionInterimTranscript);
    };

    recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      console.error("Speech recognition error", event.error);
      if (
        event.error === "not-allowed" ||
        event.error === "service-not-allowed"
      ) {
        setIsListening(false);
      }
    };

    recognition.onend = () => {
      console.log("Voice recognition ended");
      if (isListeningRef.current) {
        // If we're still listening, we need to restart.
        // CRITICALLY: Update the base text to include what we just heard, so the next session appends to it.
        sessionBaseText = searchTextRef.current;
        try {
          recognition.start();
        } catch (e) {
          console.error("Failed to restart recognition", e);
          setIsListening(false);
        }
      } else {
        setInterimText("");
      }
    };

    try {
      recognition.start();
    } catch (e) {
      console.error("Failed to start recognition", e);
      setIsListening(false);
    }

    return () => {
      recognition.stop();
    };
  }, [isListening, language]);

  const toggleListening = () => {
    setIsListening((prev) => !prev);
  };

  const [isEmailHovered, setIsEmailHovered] = useState(false);
  const [fontOffset, setFontOffset] = useState(0); // Offset in percentage (0 = normal, +2 = A+ once, -2 = A- once)
  const navigate = useNavigate();

  // Apply font size adjustment to the entire website using CSS zoom
  useEffect(() => {
    const zoomLevel = 100 + fontOffset; // e.g., 100%, 102%, 98%
    document.body.style.zoom = `${zoomLevel}%`;

    // Cleanup on unmount
    return () => {
      document.body.style.zoom = "100%";
    };
  }, [fontOffset]);

  // Font size handlers - each click adjusts by 2%
  const increaseFontSize = () => {
    setFontOffset((prev) => Math.min(prev + 2, 2)); // Max +20%
  };

  const decreaseFontSize = () => {
    setFontOffset((prev) => Math.max(prev - 2, -2)); // Min -20%
  };

  const resetFontSize = () => {
    setFontOffset(0); // Reset to normal
  };

  const [isSpeechOn, setIsSpeechOn] = useState(false);

  useEffect(() => {
    if (!isSpeechOn) {
      window.speechSynthesis.cancel();
      return;
    }

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const text = target.innerText?.trim();

      if (text && text.length > 0) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 1;
        utterance.pitch = 1;
        window.speechSynthesis.speak(utterance);
      }
    };

    const handleMouseOut = () => {
      window.speechSynthesis.cancel();
    };

    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseout", handleMouseOut);

    return () => {
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);
      window.speechSynthesis.cancel();
    };
  }, [isSpeechOn]);

  const toggleSpeech = () => {
    setIsSpeechOn(!isSpeechOn);
  };

  useEffect(() => {
    let isMounted = true;

    const fetchMenu = async () => {
      try {
        setIsMenuLoading(true);
        setMenuError(null);
        const response = await fetch(`${CMS_BACKEND_URL}/menu-bar-json`);

        if (!response.ok) {
          throw new Error(`Failed to load menu (${response.status})`);
        }

        const data = (await response.json()) as MenuResponse;
        if (!data?.menu || !Array.isArray(data.menu)) {
          throw new Error("Menu payload is invalid");
        }

        if (isMounted) {
          setMenuData(data.menu);
        }
      } catch (error) {
        console.error("Failed to fetch menu data", error);
        if (isMounted) {
          setMenuError(
            error instanceof Error ? error.message : "Failed to load menu"
          );
        }
      } finally {
        if (isMounted) {
          setIsMenuLoading(false);
        }
      }
    };

    fetchMenu();

    return () => {
      isMounted = false;
    };
  }, []);

  const navItems = menuData;

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [expandedMobileSection, setExpandedMobileSection] = useState<
    string | null
  >(null);
  const [expandedMobileSubSection, setExpandedMobileSubSection] = useState<
    string | null
  >(null);

  const subLeaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mainLeaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const toggleMobileSection = (section: string) => {
    setExpandedMobileSection(
      expandedMobileSection === section ? null : section
    );
    setExpandedMobileSubSection(null); // Reset sub-section when switching main sections
  };

  const toggleMobileSubSection = (e: React.MouseEvent, subsection: string) => {
    e.stopPropagation();
    setExpandedMobileSubSection(
      expandedMobileSubSection === subsection ? null : subsection
    );
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setExpandedMobileSection(null);
    setExpandedMobileSubSection(null);
  };

  const handleNavClick = (item: MenuItem) => {
    if (item.url || isExternalLink(item.path)) {
      window.open(item.url ?? item.path, "_blank", "noopener,noreferrer");
      return;
    }

    if (item.path) {
      navigate({ to: item.path });
    }
  };

  // ... existing ref logic ...

  return (
    <div className="mb-[30px] sticky top-0 z-[100] bg-white shadow-sm font-helvetica">
      {/* Top Blue Bar */}
      <div className="w-full h-auto flex items-center min-h-[36px] bg-[#0085E2] py-1 md:py-0">
        <div className="container mx-auto px-4 h-full flex flex-wrap items-center justify-center md:justify-end md:mr-[80px] gap-2 md:gap-x-[20px] text-[#FFFFFF] text-[10px] md:text-[12px]">
          {/* Links Group */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <div
              onClick={() => navigate({ to: "/photo-gallery" })}
              className="whitespace-nowrap cursor-pointer hover:underline transition-colors"
            >
              Gallery
            </div>
            <div
              onClick={() => navigate({ to: "/missionlife" })}
              className="whitespace-nowrap cursor-pointer hover:underline transition-colors"
            >
              Mission LiFE
            </div>
            <div
              className="relative flex items-center gap-[4px] md:gap-[8px] whitespace-nowrap cursor-pointer transition-colors"
              onMouseEnter={() => setIsEmailHovered(true)}
              onMouseLeave={() => setIsEmailHovered(false)}
            >
              Email
              <img
                src={down_arrow}
                alt="down arrow"
                className={`w-[5px] h-[3px] md:w-[5.82px] md:h-[3.43px] transition-transform ${isEmailHovered ? "rotate-180" : ""}`}
              />
              {/* Email Dropdown (Keep existing logic) */}
              {isEmailHovered && (
                <div className="absolute top-full left-[-10px] pt-1 z-50">
                  <div className="w-[150px] bg-white rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.12)] border border-gray-100 py-2">
                    <a
                      href="https://outlook.live.com/mail/0/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full text-[12px] py-2 px-3 text-gray-700 hover:text-[#00A3FF] hover:bg-[#00A3FF]/5 transition-colors duration-200 text-left cursor-pointer"
                    >
                      MPCB Office 365
                    </a>
                    <a
                      href="https://mail.mpcb.gov.in/owa/auth/logon.aspx?replaceCurrent=1&url=https%3a%2f%2fmail.mpcb.gov.in%2fowa%2f"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full text-[12px] py-2 px-3 text-gray-700 hover:text-[#00A3FF] hover:bg-[#00A3FF]/5 transition-colors duration-200 text-left cursor-pointer"
                    >
                      MPCB Exchange
                    </a>
                  </div>
                </div>
              )}
            </div>
            <div
              onClick={() => navigate({ to: "/contact-us" })}
              className="whitespace-nowrap cursor-pointer hover:underline transition-colors"
            >
              Contact Us
            </div>
          </div>

          <div className="hidden md:block">|</div>

          {/* Font Size & Lang & Search Group */}
          <div className="flex items-center gap-2 md:gap-[20px]">
            <div className="flex items-center gap-2 md:gap-[20px]">
              <button
                onClick={decreaseFontSize}
                className="hover:underline cursor-pointer"
              >
                A-
              </button>
              <button
                onClick={resetFontSize}
                className="hover:underline cursor-pointer"
              >
                A
              </button>
              <button
                onClick={increaseFontSize}
                className="hover:underline cursor-pointer"
              >
                A+
              </button>
            </div>
            <div className="hidden md:block">|</div>

            {/* Language Dropdown */}
            <div
              className="relative flex items-center gap-[6px] md:gap-[10px] cursor-pointer"
              onMouseEnter={() => setIsDropdownOpen(true)}
              onMouseLeave={() => setIsDropdownOpen(false)}
            >
              <img
                src={translate}
                alt="translate"
                className="w-[12px] h-[12px] md:w-[15.04px] md:h-[15.04px]"
              />
              <span>{language}</span>
              <img
                src={down_arrow}
                alt="down arrow"
                className={`w-[4px] h-[2px] md:w-[5.82px] md:h-[2.93px] transition-transform ${isDropdownOpen ? "rotate-180" : ""}`}
              />
              {isDropdownOpen && (
                <div className="absolute top-full right-0 pt-1 z-50">
                  <div className="w-[100px] bg-white rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.12)] border border-gray-100 py-2">
                    {(["English", "Marathi", "Hindi"] as const)
                      .filter((lang) => lang !== language)
                      .map((lang) => (
                        <button
                          key={lang}
                          className="w-full text-[12px] py-2 px-3 text-gray-700 hover:text-[#00A3FF] hover:bg-[#00A3FF]/5 transition-colors duration-200 text-left cursor-pointer"
                          onClick={(e) => {
                            e.stopPropagation();
                            setIsDropdownOpen(false);
                            setLanguage(lang);
                          }}
                        >
                          {lang}
                        </button>
                      ))}
                  </div>
                </div>
              )}
            </div>

            {/* Speech Toggle Button */}
            <div
              className={`rounded-[8px] border border-white/30 cursor-pointer h-[24px] md:h-[28px] px-2 flex items-center justify-center gap-1 transition-all duration-300 ${isSpeechOn ? "bg-white/20" : "hover:bg-white/10"}`}
              onClick={toggleSpeech}
              title={isSpeechOn ? "Turn Speech Off" : "Turn Speech On"}
            >
              {isSpeechOn ? (
                <>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                    <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                    <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                  </svg>
                  <span className="text-[10px] md:text-[12px] font-medium hidden md:block">
                    Speech On
                  </span>
                </>
              ) : (
                <>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="opacity-80"
                  >
                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                    <line x1="23" y1="9" x2="17" y2="15" />
                    <line x1="17" y1="9" x2="23" y2="15" />
                  </svg>
                  <span className="text-[10px] md:text-[12px] font-medium hidden md:block">
                    Speech Off
                  </span>
                </>
              )}
            </div>

            {/* Search Box - Hidden on very small screens if needed, or compacted */}
            <div
              className={`rounded-[8px] bg-white/20 w-[120px] md:w-[180px] h-[24px] md:h-[28px] flex items-center gap-[6px] px-[8px] hover:bg-white/30 transition-colors focus-within:bg-white/30 ${isListening ? "ring-2 ring-red-400 bg-white/30" : ""}`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="opacity-90 shrink-0"
              >
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
              <input
                type="text"
                value={searchText + interimText}
                onChange={(e) => {
                  setSearchText(e.target.value);
                  setInterimText("");
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && searchText.trim()) {
                    navigate({
                      to: "/search",
                      search: { q: searchText.trim() },
                    });
                  }
                }}
                placeholder={isListening ? "Listening..." : "Search"}
                className="bg-transparent border-none outline-none text-white placeholder-white/80 text-[10px] md:text-[12px] w-full font-medium"
              />
              <button
                onClick={toggleListening}
                className={`shrink-0 focus:outline-none transition-colors cursor-pointer ${isListening ? "text-red-500 animate-pulse" : "text-white/90 hover:text-white"}`}
                title="Voice Search"
              >
                {isListening ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="1" y1="1" x2="23" y2="23"></line>
                    <path d="M9 9v3a3 3 0 0 0 5.12 2.12M15 9.34V4a3 3 0 0 0-5.94-.6"></path>
                    <path d="M17 16.95A7 7 0 0 1 5 12v-2m14 0v2a7 7 0 0 1-.11 1.23"></path>
                    <line x1="12" y1="19" x2="12" y2="23"></line>
                    <line x1="8" y1="23" x2="16" y2="23"></line>
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path>
                    <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
                    <line x1="12" y1="19" x2="12" y2="23"></line>
                    <line x1="8" y1="23" x2="16" y2="23"></line>
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="w-full min-h-[40px] h-auto flex items-center bg-white py-3 px-4 shadow-sm relative">
        <div className="container mx-auto md:mr-[80px] md:ml-[80px] flex items-center justify-between">
          {/* Logo Section */}
          <Link to="/" className="flex items-center shrink-0 gap-2">
            <img
              src={mpcblogonew}
              alt="mpcb logo"
              className="w-[180px] md:w-[300px] h-auto"
            />
          </Link>

          {/* Desktop Navigation - Hidden on Mobile */}
          <div className="hidden xl:flex flex-col items-end grow ml-[20px]">
            <div className="flex flex-col items-end gap-y-2">
              {isMenuLoading && (
                <div className="text-[12px] text-gray-500">Loading menu…</div>
              )}
              {!isMenuLoading && menuError && (
                <div className="text-[12px] text-red-500">{menuError}</div>
              )}
              {!isMenuLoading && !menuError && navItems.length > 0 && (
                <div className="flex flex-wrap items-center justify-end gap-x-4 gap-y-1 text-[#000000] text-[14.05px] w-full">
                  {navItems.map((item, index) => {
                    const itemHasChildren =
                      !!item.hasDropdown && !!item.children && item.children.length > 0;
                    const isDropdownActive = activeDropdownLabel === item.label;

                    return (
                      <div
                        key={index}
                        className="relative flex items-center gap-1 whitespace-nowrap cursor-pointer hover:text-[#0085E2] transition-colors py-1"
                        onClick={() => {
                          if (item.path || item.url) {
                            handleNavClick(item);
                            return;
                          }
                          if (!itemHasChildren) {
                            handleNavClick(item);
                          }
                        }}
                        onMouseEnter={() => {
                          if (mainLeaveTimer.current) {
                            clearTimeout(mainLeaveTimer.current);
                            mainLeaveTimer.current = null;
                          }
                          if (itemHasChildren) {
                            setActiveDropdownLabel(item.label);
                          }
                        }}
                        onMouseLeave={() => {
                          if (itemHasChildren) {
                            mainLeaveTimer.current = setTimeout(() => {
                              setActiveDropdownLabel(null);
                              setActiveSubDropdownLabel(null);
                              setSubDropdownPos(null);
                            }, 150);
                          }
                        }}
                      >
                        <span className="whitespace-normal break-words leading-snug">
                          {item.label}
                        </span>
                        {itemHasChildren && (
                          <img
                            src={down_arrow_black}
                            alt="arrow"
                            className={`w-[5.82px] h-[3.43px] transition-transform duration-200 ${isDropdownActive ? "rotate-180" : ""}`}
                          />
                        )}

                        {itemHasChildren && isDropdownActive && (
                          <div className="absolute top-full right-0 pt-2 z-50">
                            <div className="w-[420px] max-w-[70vw] max-h-[60vh] overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden bg-white rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.12)] border border-gray-100 py-2">
                              {item.children?.map((child, childIndex) => {
                                const childHasChildren =
                                  !!child.children && child.children.length > 0;
                                return (
                                  <div
                                    key={childIndex}
                                    onMouseEnter={(e) => {
                                      if (childHasChildren) {
                                        // Cancel any pending close and (re)open this sub-dropdown
                                        if (subLeaveTimer.current) {
                                          clearTimeout(subLeaveTimer.current);
                                          subLeaveTimer.current = null;
                                        }
                                        const rect = e.currentTarget.getBoundingClientRect();
                                        setSubDropdownPos({ top: rect.top, left: rect.left - 268 });
                                        setSubDropdownItems(child.children!);
                                        setActiveSubDropdownLabel(child.label);
                                      } else {
                                        // Non-sub-dropdown row: close any open sub-dropdown after delay
                                        if (subLeaveTimer.current) clearTimeout(subLeaveTimer.current);
                                        subLeaveTimer.current = setTimeout(() => {
                                          setActiveSubDropdownLabel(null);
                                          setSubDropdownPos(null);
                                        }, 100);
                                      }
                                    }}
                                    onMouseLeave={() => {
                                      if (childHasChildren) {
                                        subLeaveTimer.current = setTimeout(() => {
                                          setActiveSubDropdownLabel(null);
                                          setSubDropdownPos(null);
                                        }, 100);
                                      }
                                    }}
                                  >
                                    <div
                                      onClick={() => {
                                        if (child.path || child.url) {
                                          handleNavClick(child);
                                          return;
                                        }
                                        if (!childHasChildren) {
                                          handleNavClick(child);
                                        }
                                      }}
                                      className="px-4 py-2.5 text-[13px] text-gray-700 hover:text-[#00A3FF] hover:bg-[#00A3FF]/5 transition-colors flex items-center justify-between cursor-pointer whitespace-normal break-words leading-snug"
                                    >
                                      <span>{child.label}</span>
                                      {childHasChildren && (
                                        <svg
                                          className="w-3 h-3 text-gray-400"
                                          fill="none"
                                          stroke="currentColor"
                                          viewBox="0 0 24 24"
                                        >
                                          <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M9 5l7 7-7 7"
                                          />
                                        </svg>
                                      )}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="xl:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-gray-600 focus:outline-none"
            >
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="xl:hidden bg-white border-t border-gray-100 absolute w-full left-0 top-full shadow-lg max-h-[85vh] overflow-y-auto z-[110]">
          <div className="flex flex-col p-2 pt-4 pb-12 gap-1 text-[15px] font-medium text-gray-800">
            {navItems.length === 0 && !isMenuLoading && menuError && (
              <div className="px-4 py-3 text-[13px] text-red-500">
                {menuError}
              </div>
            )}
            {navItems.map((item, index) => {
              const isExpanded = expandedMobileSection === item.label;
              const hasDropdown = !!item.children && item.children.length > 0;

              return (
                <div
                  key={index}
                  className="flex flex-col border-b border-gray-50 last:border-0 overflow-hidden"
                >
                  <div
                    className={`flex justify-between items-center px-4 py-3.5 cursor-pointer transition-colors duration-200 ${isExpanded ? "bg-[#0085E2]/5 text-[#0085E2]" : "hover:bg-gray-50"}`}
                    onClick={() => {
                      if (hasDropdown) {
                        if (isExpanded && (item.path || item.url)) {
                          handleNavClick(item);
                          closeMobileMenu();
                        } else {
                          toggleMobileSection(item.label);
                        }
                        return;
                      }
                      handleNavClick(item);
                      closeMobileMenu();
                    }}
                  >
                    <span className="select-none">{item.label}</span>
                    {hasDropdown && (
                      <svg
                        className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${isExpanded ? "rotate-0 text-[#0085E2]" : "rotate-[-90deg]"}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    )}
                  </div>

                  {/* Submenu Expansion */}
                  {hasDropdown && (
                    <div
                      className={`transition-all duration-300 ease-in-out bg-gray-50/50 ${isExpanded ? "max-h-[2000px] opacity-100 py-2" : "max-h-0 opacity-0 pointer-events-none"}`}
                    >
                      <div className="flex flex-col gap-1 px-2">
                        {item.children?.map((child, childIndex) => {
                          const isSubExpanded =
                            expandedMobileSubSection === child.label;
                          const hasSubmenu =
                            !!child.children && child.children.length > 0;

                          return (
                            <div key={childIndex} className="flex flex-col">
                              <div
                                onClick={(e) => {
                                  if (hasSubmenu) {
                                    if (
                                      isSubExpanded &&
                                      (child.path || child.url)
                                    ) {
                                      handleNavClick(child);
                                      closeMobileMenu();
                                    } else {
                                      toggleMobileSubSection(e, child.label);
                                    }
                                  } else {
                                    handleNavClick(child);
                                    closeMobileMenu();
                                  }
                                }}
                                className={`px-6 py-2.5 rounded-lg text-[13.5px] transition-all flex items-center justify-between cursor-pointer ${isSubExpanded ? "text-[#0085E2] font-semibold bg-white shadow-sm" : "text-gray-600 hover:text-[#0085E2]"}`}
                              >
                                <span className="select-none">
                                  {child.label}
                                </span>
                                {hasSubmenu && (
                                  <svg
                                    className={`w-3.5 h-3.5 transition-transform duration-300 ${isSubExpanded ? "rotate-0" : "rotate-[-90deg]"}`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                  >
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth={2}
                                      d="M19 9l-7 7-7-7"
                                    />
                                  </svg>
                                )}
                              </div>

                              {/* Nested Submenu */}
                              {hasSubmenu && (
                                <div
                                  className={`transition-all duration-300 ease-in-out border-l-2 border-[#0085E2]/20 ml-8 my-1 flex flex-col gap-1 overflow-hidden ${isSubExpanded ? "max-h-[500px] opacity-100 py-1" : "max-h-0 opacity-0"}`}
                                >
                                  {child.children?.map(
                                    (grandChild, grandIndex) => (
                                      <div
                                        key={grandIndex}
                                        onClick={() => {
                                          handleNavClick(grandChild);
                                          closeMobileMenu();
                                        }}
                                        className="px-4 py-2 text-[13px] text-gray-500 hover:text-[#0085E2] cursor-pointer select-none"
                                      >
                                        • {grandChild.label}
                                      </div>
                                    )
                                  )}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Gray separator */}
      <div className="w-full h-px bg-black/10"></div>

      {/* Sub-dropdown portal — rendered at body level to escape overflow clipping */}
      {activeSubDropdownLabel && subDropdownPos && createPortal(
        <div
          style={{ position: "fixed", top: subDropdownPos.top, left: subDropdownPos.left, zIndex: 9999 }}
          onMouseEnter={() => {
            if (subLeaveTimer.current) {
              clearTimeout(subLeaveTimer.current);
              subLeaveTimer.current = null;
            }
            if (mainLeaveTimer.current) {
              clearTimeout(mainLeaveTimer.current);
              mainLeaveTimer.current = null;
            }
          }}
          onMouseLeave={() => {
            if (subLeaveTimer.current) clearTimeout(subLeaveTimer.current);
            subLeaveTimer.current = setTimeout(() => {
              setActiveSubDropdownLabel(null);
              setSubDropdownPos(null);
              setActiveDropdownLabel(null);
            }, 100);
          }}
        >
          <div className="w-[260px] bg-white rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.12)] border border-gray-100 py-2">
            {subDropdownItems.map((grandChild, i) => (
              <div
                key={i}
                onClick={() => handleNavClick(grandChild)}
                className="px-4 py-2.5 text-[13px] text-gray-700 hover:text-[#00A3FF] hover:bg-[#00A3FF]/5 cursor-pointer whitespace-normal break-words leading-snug"
              >
                {grandChild.label}
              </div>
            ))}
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}

export default NavBar;
