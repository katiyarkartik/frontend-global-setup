import React, { useState, useEffect, useRef } from 'react';
import { FiChevronDown } from 'react-icons/fi';

function CommonDropdown({ options, value, onChange, position = 'right', icon }) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const wrapperRef = useRef();

  useEffect(() => {
    if (!value && options?.length) {
      onChange(options[0].value);
    }

    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
        setSearch('');
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [value, options, onChange]);

  const selectedLabel = options.find((opt) => opt.value === value)?.label || '-- Select --';

  const filteredOptions = options.filter(opt =>
    opt.label.toLowerCase().includes(search.toLowerCase())
  );

  // Compute position styles
  const positionStyle =
    position === 'right'
      ? { right: 0 }
      : position === 'center'
      ? { left: '50%', transform: 'translateX(-50%)' }
      : { left: 0 }; // default = left

  return (
    <div style={{display:'flex', gap:'4px', alignItems:'center'}}>
        <p>{icon}</p>
    <div ref={wrapperRef} style={{ position: 'relative', display: 'inline-block' }}>
      <button onClick={() => setOpen(prev => !prev)}>
        {selectedLabel} <FiChevronDown style={{ transition: 'transform 0.2s', transform: open ? 'rotate(180deg)' : 'rotate(0)' }} />
      </button>

      <div
        style={{
          position: 'absolute',
          top: '100%',
          zIndex: 999,
          background: 'white',
          boxShadow: '0px 2px 4px rgba(0,0,0,0.1)',
          maxHeight: open ? '500px' : '0px',
          overflow: 'hidden',
          transition: 'max-height 0.3s ease',
          minWidth: '100%',
          ...positionStyle, // dynamically applied position
        }}
      >
        {open && (
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search..."
              style={{
                padding: '6px 12px',
                outline: 'none',
                border: 'none',
              }}
            />
            <div>
              {filteredOptions.map((opt) => (
                <div
                  key={opt.value}
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                    setSearch('');
                  }}
                  style={{
                    padding: '6px 12px',
                    cursor: 'pointer',
                  }}
                >
                  {opt.label}
                </div>
              ))}
              {filteredOptions.length === 0 && (
                <div style={{ padding: '6px 12px', color: '#999' }}>
                  No results
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
    </div>
  );
}

export default CommonDropdown;
