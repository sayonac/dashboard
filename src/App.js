import { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import CalendarComponent from 'react-calendar';
import { X, Menu, MapPin, Clock, Check, Bell, User, Pin, ChevronDown, LayoutGrid, CalendarDays, Monitor, Image } from 'lucide-react';
import { completedSessions, noticeItems, upcomingSessions } from './utils/dashboardData';

const TutorDashboard = () => {
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showTutorRequest, setShowTutorRequest] = useState(false);
  const [calendarDate, setCalendarDate] = useState(new Date());
  const eventDates = [18, 22,];

  // For showing the alert.
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowTutorRequest(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);


// Adding special classes for special events.
  const tileClassName = ({ date, view }) => {
    if (view === 'month') {
      const day = date.getDate();
      if (eventDates.includes(day) && date.getMonth() === calendarDate.getMonth()) {
        return 'react-calendar-event';
      }
    }
    return null;
  };


  return (
    <div>
      <nav className="navbar navbar-light bg-white border-bottom sticky-top">
        <div className="container-fluid d-flex justify-content-between align-items-center">
          <div className="d-none d-lg-flex align-items-center">
            <img
              src="/lorem.jpg"
              alt="Logo"
              style={{ height: '50px' }}
              className="me-2"
            />
            <span className="fw-bold text-uppercase" style={{ letterSpacing: '0.5px' }}>
              LOREMLOGO
            </span>
          </div>

          <ul className="navbar-nav d-none d-lg-flex flex-row gap-4">
            <li className="nav-item">
              <a className="nav-link text-dark small " href="#">K-12 Videos</a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-dark small" href="#">Podcasts</a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-dark small" href="#">FAQs</a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-dark small" href="#">
                Help and Support
              </a>
            </li>
          </ul>

          <div className="d-none d-lg-flex align-items-center gap-3">
            <div
              className="rounded-circle bg-primary d-flex justify-content-center align-items-center text-white"
              style={{ width: '30px', height: '30px' }}
            >
              V
            </div>
            <span className="small">Hello, Victor</span>
            <Bell size={18} className="text-muted" />

          </div>
        </div>
        <div className="nav-divider d-none d-md-block "></div>

        <div className="container-fluid d-flex justify-content-between align-items-center">
          <div className="d-none d-lg-flex align-items-center justify-content-between w-100">
            <span className="navbar-brand mb-0 fw-semibold">Tutor Dashboard</span>

            <div className="desktop-nav d-flex align-items-center">
              <ul className="nav nav-tabs border-0 mb-0">
                <li className="nav-item">
                  <a className="nav-link active d-flex align-items-center" href="#">
                    <LayoutGrid size={18} className="me-1" />
                    Overview
                  </a>
                </li>
                <li className="nav-item d-flex align-items-center">
                  <a className="nav-link" href="#">
                    <CalendarDays size={18} className="me-1" />Sessions
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link d-flex align-items-center" href="#">
                    <Bell size={18} className="me-1" /> Notifications
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link d-flex align-items-center" href="#">
                    <Image size={18} className="me-1" />Media
                  </a>
                </li>
                <li className="nav-item d-flex align-items-center">
                  <a className="nav-link" href="#">
                    <Monitor size={18} className="me-1" /> Whiteboard
                  </a>
                </li>
                <li className="nav-item d-flex align-items-center">
                  <a className="nav-link" href="#">
                    <User size={18} className="me-1" />Account
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="d-flex d-lg-none align-items-center justify-content-between w-100">
            <div className="d-flex align-items-center">
              <img
                src="/lorem.jpg"
                alt="Logo"
                style={{ height: '50px' }}
                className="me-2"
              />
              <span className="fw-bold text-uppercase small" style={{ letterSpacing: '0.5px' }}>
                LOREMLOGO
              </span>
            </div>
            <button
              className="btn border-0 p-1"
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              aria-label="Open menu"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>

      </nav>

    {/* Mobile side bar items */}
      <div className={`mobile-overlay ${showMobileMenu ? 'show' : ''}`} onClick={() => setShowMobileMenu(false)} />
      <div className={`mobile-menu ${showMobileMenu ? 'open' : ''}`}>
        <div className="p-3">
          <div className="d-flex align-items-center justify-content-between mb-3">
            <div className="d-flex align-items-center gap-2">
              <div className="avatar-mob"></div>
              <span >Hello Victor</span>
            </div>
            <button
              className="btn btn-link p-0 text-dark"
              onClick={() => setShowMobileMenu(false)}
              aria-label="Close menu"
            >
              <X size={22} />
            </button>
          </div>

          <ul className="list-unstyled mt-3">
            <li className="mb-2">
              <a href="#" className="menu-link fw-bold">
                <LayoutGrid size={18} className="me-2" /> Overview
              </a>
            </li>
            <li className="mb-2">
              <a href="#" className="menu-link">
                <CalendarDays size={18} className="me-2" /> Sessions
              </a>
            </li>
            <li className="mb-2">
              <a href="#" className="menu-link">
                <Bell size={18} className="me-2" /> Notifications
              </a>
            </li>
            <li className="mb-2">
              <a href="#" className="menu-link">
                <Image size={18} className="me-2" /> Media
              </a>
            </li>
            <li className="mb-2">
              <a href="#" className="menu-link">
                <Monitor size={18} className="me-2" /> Whiteboard
              </a>
            </li>
            <li className="mb-2">
              <a href="#" className="menu-link">
                <User size={18} className="me-2" /> Account
              </a>
            </li>
          </ul>

        </div>
      </div>


      <div className="container-fluid p-4 main-container">
        {showTutorRequest && (
          <div className="row mb-4 position-relative">
            <div className="col-12">
              {/* Alert section in desktop  */}
              <div className="alert-modal border rounded-3 p-3 d-none d-md-flex align-items-center justify-content-between position-relative">
                <button
                  className="btn-close-custom"
                  onClick={() => setShowTutorRequest(false)}
                  aria-label="Close"
                >
                  <X size={18} />
                </button>

                <div className="d-flex align-items-center">
                  <div className='avatar p-4'></div>
                 
                  <div className='p-2'>
                    <h6 className="mb-0">Tutor Request</h6>
                    <small className="text-muted">Client: Sheila Pratt</small>
                    <small className="text-muted ms-3">Date: 18 August, 2020</small>
                    <small className="text-muted ms-3">Time: 8:00AM - 10:00AM</small>
                  </div>
                </div>
                <div className="d-flex gap-2">
                  <button
                    className="btn btn-sm btn-accept d-flex flex-column align-items-center justify-content-center"
                    onClick={() => setShowTutorRequest(false)}
                  >
                    <Check size={16} />
                    Accept
                  </button>
                  <button
                    className="btn btn-sm btn-decline d-flex flex-column align-items-center justify-content-center"
                    onClick={() => setShowTutorRequest(false)}
                  >
                    <X size={16} />
                    Decline
                  </button>
                  <button className="btn btn-sm btn-propose d-flex flex-column align-items-center justify-content-center">
                    <Clock size={16} />
                    Propose new time
                  </button>
                  <button className="btn btn-sm d-flex flex-column align-items-center justify-content-center text-primary">
                    <Pin size={16} />
                    Mark as tentative
                  </button>
                </div>
              </div>
              {/* Alert section in mob */}
              <div className="alert-modal border rounded-3 p-3 d-flex flex-column d-md-none align-items-start position-relative text-center">
                <button
                  className="btn-close position-absolute top-0 end-0 m-2"
                  onClick={() => setShowTutorRequest(false)}
                ></button>

                <div className="d-flex align-items-center mb-1 w-100">
                  <div className='avatar-mob'></div>
                  <div>
                    <h6 className="fw-bold" style={{ color: "#00b8a9" }}>
                      New Tutor Request
                    </h6>
                    <small className="text-muted d-block">Client: Sheila Pratt</small>
                    <small className="text-muted d-block">Date: 20 August, 2020</small>
                    <small className="text-muted d-block">Time: 8:00AM - 10:00AM</small>
                  </div>
                </div>

                <div className="d-flex justify-content-around w-100 mt-2 flex-wrap">
                  <button className="btn btn-sm text-success d-flex flex-column align-items-center" onClick={() => setShowTutorRequest(false)}>
                    <Check size={18} />
                    <span className="small">Accept</span>
                  </button>
                  <button className="btn btn-sm text-danger d-flex flex-column align-items-center" onClick={() => setShowTutorRequest(false)}>
                    <X size={18} />
                    <span className="small">Decline</span>
                  </button>
                  <button className="btn btn-sm text-secondary d-flex flex-column align-items-center">
                    <Clock size={18} />
                    <span className="small text-nowrap">Propose new time</span>
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}


        <div className="row">         
          <div className="col-lg-8">
            <div className="row mb-4">
              <div className="col-md-4 mb-3 mb-md-0">
                <div className="stat-card stat-card-teal">
                  <h6 className="mb-2">Upcoming Tutorials</h6>
                  <h2 className="mb-0">14</h2>
                </div>
              </div>
              <div className="col-md-4 mb-3 mb-md-0">
                <div className="stat-card stat-card-cyan">
                  <h6 className="mb-2">Number of Tutorial Hours</h6>
                  <p className="mb-0" style={{ fontSize: '12px' }}>in current month</p>
                  <h2 className="mb-0">65</h2>
                </div>
              </div>
              <div className="col-md-4">
                <div className="stat-card stat-card-gray">
                  <h6 className="mb-2">Pending Tutorial Requests</h6>
                  <h2 className="mb-0">6</h2>
                </div>
              </div>
            </div>

            <div className="row">
              <div className="col-md-6 mb-4 mb-md-0">
                <div className="bg-white rounded-3 p-4 h-100">
                  <h5 className="mb-3" style={{ color: '#00b8a9' }}>Upcoming sessions this week</h5>
                  {upcomingSessions.map((session, idx) => (
                    <div key={session.id} className="session-item">
                      <div className="d-flex align-items-center justify-content-between">
                        <div className="d-flex align-items-center flex-grow-1">
                          <span className="me-3">{idx + 1}.</span>
                          <div className="flex-grow-1">
                            <div className=" mb-1">{session.student}</div>
                            <div className="d-flex align-items-center gap-3 text-muted" style={{ fontSize: '13px' }}>
                              <span className={session.time === 'TODAY' ? 'badge-today' : 'badge-time'}>
                                {session.time}
                              </span>
                              <span className="text-uppercase">{session.date}</span>
                              <span className="d-flex align-items-center">
                                <MapPin size={14} className="me-1" />
                                {session.location}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="d-flex align-items-center">
                          <div className="avatar-group me-3">
                            {session.avatars.map((avatar, i) => (
                              <div key={i} className="avatar" />
                            ))}
                          </div>
                          <div className="three-dots">⋮</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="col-md-6">
                <div className="bg-white rounded-3 p-4 h-100">
                  <h5 className="mb-3" style={{ color: '#00b8a9' }}>Completed</h5>
                  {completedSessions.map((session, idx) => (
                    <div key={session.id} className="session-item">
                      <div className="d-flex justify-content-between">
                        <div className="d-flex align-items-center flex-grow-1 gap-3">
                          <div
                            className="d-flex justify-content-center align-items-center"
                            style={{
                              width: "24px",
                              height: "24px",
                              borderRadius: "50%",
                              backgroundColor: "#0d6efd" 
                            }}
                          >
                            <Check size={16} color="#fff" />
                          </div>
                          <div className="flex-grow-1">
                            <div className=" mb-1">{session.student}</div>
                            <div className="d-flex align-items-center gap-3 text-muted" style={{ fontSize: '13px' }}>
                              <span className="text-uppercase">{session.date}</span>
                              <span className="d-flex align-items-center">
                                <MapPin size={14} className="me-1" />
                                {session.location}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="d-flex align-items-center">
                          <div className="avatar-group me-3">
                            {session.avatars.map((avatar, i) => (
                              <div key={i} className="avatar" />
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-4 mt-4 mt-lg-0">
            <div className="bg-white rounded-3 p-4 mb-4">

              <div className="calendar-container">
                <CalendarComponent
                  value={calendarDate}
                  onChange={setCalendarDate}
                  tileClassName={tileClassName}
                  formatShortWeekday={(locale, date) => ['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU'][date.getDay() === 0 ? 6 : date.getDay() - 1]}
                  showNeighboringMonth={true}
                  prev2Label={null}
                  next2Label={null}
                />
              </div>

            </div>

            <div className="bg-white rounded-3 overflow-hidden">
              <div className="p-3 border-bottom">
                <h5 className="mb-0" style={{ color: '#00b8a9' }}>Notice Board</h5>
              </div>

              <div className="notice-timeline position-relative">
                {noticeItems.map((item, index) => (
                  <div
                    key={item.id}
                    className={`notice-item position-relative ps-4 pb-3 ${index === noticeItems.length - 1 ? 'last-item' : ''
                      }`}
                  >

                    <span className="timeline-dot"></span>
                    <div className="d-flex justify-content-between align-items-start">
                      <div>
                        <div className="fw-bold" style={{ fontSize: '14px' }}>{item.title}</div>
                        <div className="text-muted" style={{ fontSize: '13px' }}>{item.message}</div>
                      </div>
                      <small className="text-muted text-nowrap ms-2">{item.date}</small>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-3 text-center border-top">
                <a href="#" className="text-decoration-none" style={{ color: '#00b8a9' }}>
                  Go to notifications <ChevronDown size={18} className="ms-2" />
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default TutorDashboard;