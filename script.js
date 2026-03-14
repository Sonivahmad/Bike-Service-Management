
        // ======================== DATA ========================
        var customers = [
            { id: 'C001', name: 'Ravi Sharma', phone: '9876543210', addr: 'Civil Lines, Meerut', jobs: 8, spent: 12400, last: '14/03/2025' },
            { id: 'C002', name: 'Mohd. Aslam', phone: '9812345678', addr: 'Hapur Road, Meerut', jobs: 5, spent: 7800, last: '13/03/2025' },
            { id: 'C003', name: 'Deepak Singh', phone: '9998887776', addr: 'Shastri Nagar, Meerut', jobs: 12, spent: 18600, last: '12/03/2025' },
            { id: 'C004', name: 'Suresh Kumar', phone: '9765432100', addr: 'Bulandshahr', jobs: 3, spent: 4200, last: '10/03/2025' },
            { id: 'C005', name: 'Anjali Devi', phone: '9632587410', addr: 'Muzaffarnagar', jobs: 6, spent: 9100, last: '11/03/2025' },
        ];
        var custId = 6;

        var bikes = [
            { id: 'B001', plate: 'UP14BX1234', owner: 'Ravi Sharma', ownerId: 'C001', brand: 'Hero', model: 'Splendor Plus', year: 2019, cc: '97cc', color: 'Black', km: 24500, lastService: '14/03/2025', jobs: 8 },
            { id: 'B002', plate: 'UP14CY5678', owner: 'Mohd. Aslam', ownerId: 'C002', brand: 'Honda', model: 'Shine', year: 2021, cc: '124cc', color: 'Red', km: 18200, lastService: '13/03/2025', jobs: 5 },
            { id: 'B003', plate: 'UP14AZ9012', owner: 'Deepak Singh', ownerId: 'C003', brand: 'Bajaj', model: 'Pulsar 150', year: 2020, cc: '149cc', color: 'Blue', km: 32100, lastService: '12/03/2025', jobs: 12 },
            { id: 'B004', plate: 'UP14DW3456', owner: 'Suresh Kumar', ownerId: 'C004', brand: 'TVS', model: 'Apache 160', year: 2022, cc: '160cc', color: 'White', km: 11800, lastService: '10/03/2025', jobs: 3 },
            { id: 'B005', plate: 'UP14EV7890', owner: 'Anjali Devi', ownerId: 'C005', brand: 'Honda', model: 'Activa 6G', year: 2023, cc: '109cc', color: 'Pearl White', km: 8400, lastService: '11/03/2025', jobs: 6 },
        ];
        var bikeId = 6;

        var mechanics = [
            { id: 'M001', name: 'Ramesh Sharma', spec: 'All Rounder', phone: '9876540001', exp: 12, shift: 'Full Day (9AM–6PM)', salary: 22000, jobs: 48, ava: 'RS', color: '#ff6b2b', active: true },
            { id: 'M002', name: 'Sunil Yadav', spec: 'Engine Specialist', phone: '9876540002', exp: 8, shift: 'Full Day (9AM–6PM)', salary: 18000, jobs: 35, ava: 'SY', color: '#3b82f6', active: true },
            { id: 'M003', name: 'Pintu Kumar', spec: 'Electrical Expert', phone: '9876540003', exp: 5, shift: 'Morning (9AM–1PM)', salary: 14000, jobs: 22, ava: 'PK', color: '#22c55e', active: true },
        ];
        var mechId = 4;

        var jobs = [
            { id: 'J001', custId: 'C001', customer: 'Ravi Sharma', bike: 'UP14BX1234', bikeModel: 'Hero Splendor Plus', mechId: 'M001', mechanic: 'Ramesh Sharma', service: 'General Service', services: ['Oil Change', 'Air Filter Clean'], priority: 'Normal', km: 24500, estCost: 800, complaint: 'Engine miss kar raha tha', work: 'Oil change, spark plug, air filter clean', notes: '', status: 'done', date: '14/03/2025' },
            { id: 'J002', custId: 'C002', customer: 'Mohd. Aslam', bike: 'UP14CY5678', bikeModel: 'Honda Shine', mechId: 'M002', mechanic: 'Sunil Yadav', service: 'Brake Service', services: ['Brake Pad Replacement'], priority: 'Urgent', km: 18200, estCost: 500, complaint: 'Brake nahi lag raha', work: 'Brake pad change, wire tighten', notes: 'Urgent', status: 'inprogress', date: '14/03/2025' },
            { id: 'J003', custId: 'C003', customer: 'Deepak Singh', bike: 'UP14AZ9012', bikeModel: 'Bajaj Pulsar 150', mechId: 'M001', mechanic: 'Ramesh Sharma', service: 'Engine Repair', services: ['Engine Inspection', 'Chain Lubrication'], priority: 'Normal', km: 32100, estCost: 2500, complaint: 'Engine se awaaz', work: 'Engine inspection, piston check', notes: 'Old customer', status: 'waiting', date: '14/03/2025' },
            { id: 'J004', custId: 'C004', customer: 'Suresh Kumar', bike: 'UP14DW3456', bikeModel: 'TVS Apache 160', mechId: 'M003', mechanic: 'Pintu Kumar', service: 'Electrical Work', services: ['Headlight Fix'], priority: 'Normal', km: 11800, estCost: 600, complaint: 'Headlight nahi jali', work: 'Wiring, bulb change', notes: '', status: 'done', date: '13/03/2025' },
            { id: 'J005', custId: 'C005', customer: 'Anjali Devi', bike: 'UP14EV7890', bikeModel: 'Honda Activa 6G', mechId: 'M002', mechanic: 'Sunil Yadav', service: 'Tyre Change', services: ['Front Tyre Change'], priority: 'Normal', km: 8400, estCost: 1200, complaint: 'Tyre puncture', work: 'Front tyre change', notes: '', status: 'delivered', date: '13/03/2025' },
        ];
        var jobId = 6;

        // SERVICE RATE CARD
        var services = [
            { id: 'S001', name: 'Labour Charge', cat: 'Labour', price: 200, dur: 'Per service', desc: 'Basic labour charge' },
            { id: 'S002', name: 'Oil Change (Engine Oil)', cat: 'Oil & Fluids', price: 350, dur: '30 mins', desc: 'Engine oil change with filter' },
            { id: 'S003', name: 'Air Filter Clean/Replace', cat: 'Engine', price: 150, dur: '20 mins', desc: 'Air filter cleaning or replacement' },
            { id: 'S004', name: 'Brake Pad Replacement', cat: 'Brake', price: 350, dur: '45 mins', desc: 'Front/rear brake pad change' },
            { id: 'S005', name: 'Chain Lubrication', cat: 'Engine', price: 100, dur: '15 mins', desc: 'Chain clean and lube' },
            { id: 'S006', name: 'Chain Set Replacement', cat: 'Engine', price: 700, dur: '1 hour', desc: 'Full chain sprocket set change' },
            { id: 'S007', name: 'Spark Plug Change', cat: 'Engine', price: 120, dur: '20 mins', desc: 'NGK/Bosch spark plug' },
            { id: 'S008', name: 'Headlight Fix', cat: 'Electrical', price: 150, dur: '30 mins', desc: 'Bulb/wiring repair' },
            { id: 'S009', name: 'Front Tyre Change', cat: 'Tyres', price: 600, dur: '45 mins', desc: 'Tube + fitting charge' },
            { id: 'S010', name: 'Rear Tyre Change', cat: 'Tyres', price: 650, dur: '45 mins', desc: 'Tube + fitting charge' },
            { id: 'S011', name: 'Full Wash & Clean', cat: 'Cleaning', price: 100, dur: '30 mins', desc: 'Pressure wash and dry' },
            { id: 'S012', name: 'Engine Inspection', cat: 'Engine', price: 250, dur: '1 hour', desc: 'Full engine diagnostic' },
        ];
        var svcId = 13;

        var parts = [
            { id: 'P001', name: 'Engine Oil (1L)', cat: 'Lubricants', partNo: 'EO-001', stock: 18, costPrice: 180, sellPrice: 250, compat: 'All bikes', reorder: 5 },
            { id: 'P002', name: 'Brake Pad Set', cat: 'Brake', partNo: 'BP-002', stock: 3, costPrice: 120, sellPrice: 200, compat: 'Hero, Honda', reorder: 5 },
            { id: 'P003', name: 'Air Filter', cat: 'Filters', partNo: 'AF-003', stock: 12, costPrice: 80, sellPrice: 150, compat: '100-150cc', reorder: 5 },
            { id: 'P004', name: 'Spark Plug', cat: 'Engine', partNo: 'SP-004', stock: 20, costPrice: 50, sellPrice: 80, compat: 'All bikes', reorder: 10 },
            { id: 'P005', name: 'Chain Set', cat: 'Engine', partNo: 'CS-005', stock: 4, costPrice: 350, sellPrice: 600, compat: 'Bajaj, Hero', reorder: 3 },
            { id: 'P006', name: 'Headlight Bulb 35W', cat: 'Electrical', partNo: 'HB-006', stock: 2, costPrice: 60, sellPrice: 120, compat: 'All bikes', reorder: 5 },
        ];
        var partId = 7;

        var expenses = [
            { date: '14/03/2025', cat: 'Parts Purchase', desc: 'Engine oil 10L batch', amt: 1800, to: 'Sharma Auto Parts' },
            { date: '13/03/2025', cat: 'Electricity', desc: 'Monthly bill', amt: 2200, to: 'PVVNL' },
            { date: '12/03/2025', cat: 'Parts Purchase', desc: 'Brake pads, spark plugs', amt: 1200, to: 'Sharma Auto Parts' },
        ];

        var invoices = [];
        var invId = 1;
        var invItems = [];
        var currentInvJob = null;

        // Selected services in billing
        var selectedSvcs = {};  // svc id -> {id, name, qty, price}

        // Job modal state
        var _njBike = null;
        var _njCust = null;
        var _njIsNew = false;

        // ======================== NAVIGATION ========================
        var PM = {
            dashboard: { t: 'Dashboard', s: 'Aaj ka overview' },
            jobs: { t: 'Job Cards', s: 'Sab jobs ka status' },
            customers: { t: 'Customers & Bikes', s: 'Ek hi jagah — customer aur uski bikes' },
            mechanics: { t: 'Mechanics', s: 'Team management' },
            parts: { t: 'Parts Stock', s: 'Inventory' },
            services: { t: 'Service Rate Card', s: 'Yahan prices save karo — billing mein auto-fill honge' },
            billing: { t: 'Billing', s: 'Invoice generate karo' },
            expenses: { t: 'Expenses', s: 'Workshop kharche' },
            reports: { t: 'Reports', s: 'Business analytics' },
        };

        function nav(page) {
            document.querySelectorAll('.section').forEach(function (s) { s.classList.remove('active'); });
            var sec = document.getElementById('sec-' + page);
            if (sec) sec.classList.add('active');
            document.querySelectorAll('.nav-item').forEach(function (n) {
                n.classList.remove('active');
                if (n.getAttribute('onclick') === "nav('" + page + "')") n.classList.add('active');
            });
            var m = PM[page] || {};
            document.getElementById('pg-title').textContent = m.t || page;
            document.getElementById('pg-sub').textContent = m.s || '';
            if (page === 'dashboard') renderDashboard();
            if (page === 'jobs') renderJobs();
            if (page === 'customers') renderCustomers();
            if (page === 'mechanics') renderMechanics();
            if (page === 'parts') renderParts();
            if (page === 'services') renderServices();
            if (page === 'billing') { populateMechSel(); populateJobSel(); renderInvHistory(); renderBillingChips(); }
            if (page === 'expenses') renderExpenses();
            if (page === 'reports') renderReports();
            // Close sidebar on mobile after navigation
            closeSidebar();
        }

        // ======================== DASHBOARD ========================
        function renderDashboard() {
            var active = jobs.filter(function (j) { return j.status === 'inprogress' || j.status === 'waiting'; });
            var done = jobs.filter(function (j) { return j.status === 'done'; });
            var lows = parts.filter(function (p) { return p.stock <= p.reorder; });
            document.getElementById('d-active').textContent = active.length;
            document.getElementById('d-done').textContent = done.length;
            document.getElementById('d-pend').textContent = done.length;
            document.getElementById('d-lowp').textContent = lows.length;
            document.getElementById('d-active-tag').textContent = active.length + ' active';
            document.getElementById('nb-jobs').textContent = active.length;
            document.getElementById('nb-parts').textContent = lows.length;
            var rev = invoices.reduce(function (a, b) { return a + b.total; }, 0) + 4800;
            document.getElementById('d-rev').textContent = '₹' + rev.toLocaleString('en-IN');

            document.getElementById('d-job-list').innerHTML = active.slice(0, 4).map(function (j) {
                return '<div style="background:var(--surface2);border:1px solid var(--border);border-radius:9px;padding:11px;margin-bottom:8px;cursor:pointer;border-left:3px solid ' + (j.priority === 'Urgent' ? 'var(--red)' : 'var(--orange)') + '" onclick="viewJob(\'' + j.id + '\')">'
                    + '<div class="flex jb ic" style="margin-bottom:4px"><span class="bnum">' + j.bike + '</span><span class="status ' + (j.status === 'inprogress' ? 'si' : 'sw') + '">' + (j.status === 'inprogress' ? 'In Progress' : 'Waiting') + '</span></div>'
                    + '<div style="font-size:12px;font-weight:600">' + j.bikeModel + ' — ' + j.customer + '</div>'
                    + '<div style="font-size:11px;color:var(--text3);margin-top:2px">' + j.service + ' · ' + j.mechanic + '</div>'
                    + '</div>';
            }).join('') + (active.length === 0 ? '<div style="color:var(--text3);font-size:13px;padding:16px;text-align:center">✓ Koi active job nahi!</div>' : '');

            var days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
            var vals = [5800, 7200, 4900, 8100, 9400, 12000, 6200];
            var mx = Math.max.apply(null, vals);
            document.getElementById('d-chart').innerHTML = days.map(function (d, i) {
                return '<div class="bw"><div class="bval">' + Math.round(vals[i] / 1000 * 10) / 10 + 'k</div>'
                    + '<div class="bar" style="height:' + Math.round(vals[i] / mx * 100) + '%;background:' + (i === 5 ? 'var(--orange)' : 'var(--surface3)') + '"></div>'
                    + '<div class="blbl">' + d + '</div></div>';
            }).join('');

            var svcs = [['General Svc', 38, 45], ['Engine', 22, 26], ['Electrical', 18, 21], ['Brake/Tyre', 14, 17], ['Others', 8, 10]];
            document.getElementById('d-svc-chart').innerHTML = svcs.map(function (s) {
                return '<div style="margin-bottom:9px"><div class="flex jb ic" style="margin-bottom:3px;font-size:12px"><span style="color:var(--text2)">' + s[0] + '</span><span style="font-weight:700">' + s[1] + '%</span></div>'
                    + '<div class="pb"><div class="pf" style="width:' + s[2] + '%;background:var(--orange)"></div></div></div>';
            }).join('');

            var acts = [
                { t: 'J002 — Mohd. Aslam brake service shuru', c: 'var(--blue)' },
                { t: 'Invoice INV003 — ₹1,200 — Suresh Kumar', c: 'var(--green)' },
                { t: 'J001 completed — Ravi Sharma Splendor', c: 'var(--orange)' },
                { t: 'Spark plug restock — 20 units', c: 'var(--amber)' },
                { t: 'J005 delivered — Anjali Devi Activa', c: 'var(--text3)' },
            ];
            document.getElementById('d-activity').innerHTML = acts.map(function (a) {
                return '<div class="tl-item"><div class="tl-dot" style="background:' + a.c + '"></div>'
                    + '<div><div class="tl-txt">' + a.t + '</div></div></div>';
            }).join('');
        }

        // ======================== JOB CARD MODAL ========================
        function openJobModal() {
            _njBike = null; _njCust = null; _njIsNew = false;
            document.getElementById('nj-plate').value = '';
            document.getElementById('nj-hint').textContent = 'Number plate daalo aur Search karo.';
            document.getElementById('nj-hint').style.color = '';
            document.getElementById('nj-found').style.display = 'none';
            document.getElementById('nj-new-section').style.display = 'none';
            document.getElementById('nj-job-section').style.display = 'none';
            document.getElementById('nj-start-hint').style.display = 'block';
            ['nj-km', 'nj-cost', 'nj-complaint', 'nj-work', 'nj-notes', 'nj-new-name', 'nj-new-phone', 'nj-new-model', 'nj-new-cc', 'nj-new-color'].forEach(function (id) { var el = document.getElementById(id); if (el) el.value = ''; });
            populateMechSel();
            openModal('job-modal');
        }

        function closeJobModal() {
            closeModal('job-modal');
            _njBike = null; _njCust = null; _njIsNew = false;
        }

        function lookupPlate() {
            var plate = (document.getElementById('nj-plate').value || '').trim().toUpperCase().replace(/\s/g, '');
            if (!plate) { showToast('Number plate daalo!'); return; }
            document.getElementById('nj-found').style.display = 'none';
            document.getElementById('nj-new-section').style.display = 'none';
            document.getElementById('nj-job-section').style.display = 'none';
            document.getElementById('nj-start-hint').style.display = 'none';

            var bike = bikes.find(function (b) { return b.plate.replace(/\s/g, '').toUpperCase() === plate; });
            if (bike) {
                _njBike = bike; _njIsNew = false;
                var cust = customers.find(function (c) { return c.id === bike.ownerId; }) || {};
                _njCust = cust;
                document.getElementById('nj-s-owner').textContent = bike.owner;
                document.getElementById('nj-s-phone').textContent = cust.phone || '—';
                document.getElementById('nj-s-bike').textContent = bike.brand + ' ' + bike.model + ' (' + bike.year + ')';
                document.getElementById('nj-s-last').textContent = bike.lastService;
                document.getElementById('nj-s-jobs').textContent = bike.jobs + ' jobs';
                document.getElementById('nj-found').style.display = 'block';
                document.getElementById('nj-job-section').style.display = 'block';
                document.getElementById('nj-km').value = bike.km || '';
                document.getElementById('nj-hint').textContent = '✓ Bike mili — ab job details bharo.';
                document.getElementById('nj-hint').style.color = 'var(--green)';
                showToast('✓ ' + bike.brand + ' ' + bike.model + ' — ' + bike.owner);
            } else {
                _njBike = null; _njIsNew = true;
                document.getElementById('nj-new-section').style.display = 'block';
                document.getElementById('nj-job-section').style.display = 'block';
                document.getElementById('nj-hint').textContent = '⚡ Naya bike — customer details bharo.';
                document.getElementById('nj-hint').style.color = 'var(--amber)';
                showToast('Naya bike — details fill karo!');
            }
        }

        function saveJob() {
            var plate = (document.getElementById('nj-plate').value || '').trim().toUpperCase().replace(/\s/g, '');
            if (!plate) { showToast('Number plate required!'); return; }

            var custName, custId2, bikeModel, finalBike;

            if (_njIsNew) {
                var nm = document.getElementById('nj-new-name').value.trim();
                var ph = document.getElementById('nj-new-phone').value.trim();
                var br = document.getElementById('nj-new-brand').value;
                var mo = document.getElementById('nj-new-model').value.trim() || 'Unknown';
                var yr = parseInt(document.getElementById('nj-new-year').value) || 2020;
                var cc = document.getElementById('nj-new-cc').value.trim() || '—';
                var col = document.getElementById('nj-new-color').value.trim() || '—';
                if (!nm || !ph) { showToast('Customer naam aur phone chahiye!'); return; }
                var ec = customers.find(function (c) { return c.phone === ph; });
                if (!ec) { var nid = 'C00' + custId++; ec = { id: nid, name: nm, phone: ph, addr: '—', jobs: 0, spent: 0, last: fmtDate(new Date()) }; customers.push(ec); }
                custId2 = ec.id; custName = ec.name;
                var nb = { id: 'B00' + bikeId++, plate: plate, owner: nm, ownerId: ec.id, brand: br, model: mo, year: yr, cc: cc, color: col, km: parseInt(document.getElementById('nj-km').value) || 0, lastService: fmtDate(new Date()), jobs: 0 };
                bikes.push(nb); finalBike = nb; bikeModel = br + ' ' + mo;
            } else {
                if (!_njBike) { showToast('Pehle plate search karo!'); return; }
                finalBike = _njBike; custName = _njBike.owner; custId2 = _njBike.ownerId; bikeModel = _njBike.brand + ' ' + _njBike.model;
            }

            var mechEl = document.getElementById('nj-mech');
            var mechName = (mechEl && mechEl.value) ? mechEl.options[mechEl.selectedIndex].text : 'Unassigned';
            var j = {
                id: 'J00' + jobId++, custId: custId2, customer: custName, bike: plate, bikeModel: bikeModel,
                mechId: mechEl ? mechEl.value : '', mechanic: mechName,
                service: document.getElementById('nj-svc').value,
                services: [document.getElementById('nj-svc').value],
                priority: document.getElementById('nj-priority').value,
                km: parseInt(document.getElementById('nj-km').value) || 0,
                estCost: parseInt(document.getElementById('nj-cost').value) || 0,
                complaint: document.getElementById('nj-complaint').value.trim() || 'Not specified',
                work: document.getElementById('nj-work').value.trim() || 'To be assessed',
                notes: document.getElementById('nj-notes').value.trim(),
                status: 'waiting', date: fmtDate(new Date())
            };
            jobs.unshift(j);
            if (finalBike) { finalBike.jobs++; finalBike.lastService = fmtDate(new Date()); finalBike.km = j.km || finalBike.km; }
            var uc = customers.find(function (c) { return c.id === custId2; });
            if (uc) { uc.jobs++; uc.last = fmtDate(new Date()); }
            closeJobModal();
            renderJobs(); renderDashboard(); renderCustomers();
            populateJobSel();
            showToast('✓ Job Card ' + j.id + ' created — ' + plate + ' (' + custName + ')');
        }

        // ======================== JOBS ========================
        function renderJobs(filter) {
            filter = filter || 'all';
            var list = jobs;
            if (filter === 'active') list = jobs.filter(function (j) { return j.status === 'inprogress' || j.status === 'waiting'; });
            if (filter === 'done') list = jobs.filter(function (j) { return j.status === 'done'; });
            if (filter === 'delivered') list = jobs.filter(function (j) { return j.status === 'delivered'; });

            var stMap = { waiting: { cls: 'sw', lbl: 'Waiting' }, inprogress: { cls: 'si', lbl: 'In Progress' }, done: { cls: 'sd', lbl: 'Done' }, delivered: { cls: 'sdl', lbl: 'Delivered' }, cancelled: { cls: 'sc', lbl: 'Cancelled' } };

            document.getElementById('jobs-body').innerHTML = list.map(function (j) {
                var st = stMap[j.status] || { cls: 'sw', lbl: j.status };
                return '<tr>'
                    + '<td><span class="mono" style="font-size:10px;color:var(--orange)">' + j.id + '</span></td>'
                    + '<td><div class="bnum">' + j.bike + '</div><div style="font-size:10px;color:var(--text3)">' + j.bikeModel + '</div></td>'
                    + '<td style="font-weight:600">' + j.customer + '</td>'
                    + '<td style="font-size:12px;color:var(--text2)">' + j.mechanic + '</td>'
                    + '<td><span class="tag to">' + j.service + '</span></td>'
                    + '<td style="font-weight:700;color:var(--orange)">₹' + j.estCost.toLocaleString('en-IN') + '</td>'
                    + '<td><span class="status ' + st.cls + '">' + st.lbl + '</span></td>'
                    + '<td style="font-size:10px;color:var(--text3)">' + j.date + '</td>'
                    + '<td style="white-space:nowrap">'
                    + '<button class="btn btn-sm btn-s" style="margin-right:4px" onclick="viewJob(\'' + j.id + '\')">View</button>'
                    + '<button class="btn btn-sm" style="background:var(--ol);color:var(--orange);border:1px solid var(--om)" onclick="updateStatus(\'' + j.id + '\')">Status</button>'
                    + '</td></tr>';
            }).join('');
        }

        function setJobTab(el, k) {
            document.querySelectorAll('#job-tabs .tab').forEach(function (t) { t.classList.remove('active'); });
            el.classList.add('active'); renderJobs(k);
        }

        function viewJob(id) {
            var j = jobs.find(function (x) { return x.id === id; });
            document.getElementById('jd-title').textContent = j.id + ' — ' + j.bike;
            document.getElementById('jd-content').innerHTML =
                '<div style="background:var(--surface2);border-radius:9px;padding:12px;margin-bottom:12px">'
                + '<div class="fr fr3" style="gap:8px">'
                + '<div><div style="font-size:9px;color:var(--text3);text-transform:uppercase;letter-spacing:.06em">Bike</div><div class="bnum" style="margin-top:3px">' + j.bike + '</div><div style="font-size:11px;color:var(--text2)">' + j.bikeModel + '</div></div>'
                + '<div><div style="font-size:9px;color:var(--text3);text-transform:uppercase;letter-spacing:.06em">Customer</div><div style="font-size:13px;font-weight:700;margin-top:3px">' + j.customer + '</div></div>'
                + '<div><div style="font-size:9px;color:var(--text3);text-transform:uppercase;letter-spacing:.06em">Status</div><div style="margin-top:5px"><span class="status ' + (j.status === 'inprogress' ? 'si' : j.status === 'done' ? 'sd' : j.status === 'waiting' ? 'sw' : 'sdl') + '">' + j.status + '</span></div></div>'
                + '</div></div>'
                + '<div style="font-size:13px;line-height:2.2;background:var(--surface2);border-radius:9px;padding:12px;margin-bottom:12px">'
                + '<div><span style="color:var(--text3);min-width:130px;display:inline-block">Mechanic:</span>' + j.mechanic + '</div>'
                + '<div><span style="color:var(--text3);min-width:130px;display:inline-block">Service:</span><span class="tag to">' + j.service + '</span></div>'
                + '<div><span style="color:var(--text3);min-width:130px;display:inline-block">Priority:</span>' + j.priority + '</div>'
                + '<div><span style="color:var(--text3);min-width:130px;display:inline-block">KM Reading:</span>' + j.km.toLocaleString('en-IN') + ' km</div>'
                + '<div><span style="color:var(--text3);min-width:130px;display:inline-block">Est. Cost:</span><strong style="color:var(--orange)">₹' + j.estCost.toLocaleString('en-IN') + '</strong></div>'
                + '</div>'
                + '<div style="margin-bottom:10px"><div style="font-size:9px;color:var(--text3);text-transform:uppercase;letter-spacing:.06em;margin-bottom:4px">Customer Complaint</div>'
                + '<div style="font-size:13px;background:var(--surface2);padding:8px 10px;border-radius:7px;color:var(--text2)">' + j.complaint + '</div></div>'
                + '<div style="margin-bottom:12px"><div style="font-size:9px;color:var(--text3);text-transform:uppercase;letter-spacing:.06em;margin-bottom:4px">Work to be Done</div>'
                + '<div style="font-size:13px;background:var(--surface2);padding:8px 10px;border-radius:7px;color:var(--text2)">' + j.work + '</div></div>'
                + (j.notes ? '<div class="alert alert-a" style="margin-bottom:12px"><span>📝</span><div>' + j.notes + '</div></div>' : '')
                + '<div class="flex gap">'
                + '<button class="btn btn-p" style="flex:1" onclick="closeModal(\'job-detail-modal\');nav(\'billing\')">🧾 Generate Invoice</button>'
                + '<button class="btn btn-g" onclick="markDelivered(\'' + j.id + '\')">✅ Delivered</button>'
                + '</div>';
            openModal('job-detail-modal');
        }

        function updateStatus(id) {
            var j = jobs.find(function (x) { return x.id === id; });
            var opts = ['waiting', 'inprogress', 'done', 'delivered', 'cancelled'];
            var nxt = prompt(j.id + ' (' + j.bike + ')\nStatus update karo:\n(waiting / inprogress / done / delivered / cancelled)', j.status);
            if (nxt && opts.includes(nxt)) { j.status = nxt; renderJobs(); renderDashboard(); showToast('Status updated: ' + nxt); }
        }

        function markDelivered(id) {
            var j = jobs.find(function (x) { return x.id === id; });
            j.status = 'delivered'; closeModal('job-detail-modal');
            renderJobs(); renderDashboard();
            showToast('✓ ' + j.bike + ' delivered to ' + j.customer);
        }

        // ======================== CUSTOMERS (merged with bikes) ========================
        function renderCustomers() {
            var q = (document.getElementById('cust-search') || {}).value || '';
            q = q.toLowerCase();
            var list = customers.filter(function (c) {
                var custBikes = bikes.filter(function (b) { return b.ownerId === c.id; });
                var bikePlates = custBikes.map(function (b) { return b.plate.toLowerCase(); }).join(' ');
                return !q || c.name.toLowerCase().includes(q) || c.phone.includes(q) || bikePlates.includes(q);
            });
            document.getElementById('cust-body').innerHTML = list.map(function (c) {
                var custBikes = bikes.filter(function (b) { return b.ownerId === c.id; });
                return '<tr>'
                    + '<td><div style="font-weight:700">' + c.name + '</div><div style="font-size:10px;color:var(--text3)">' + c.addr + '</div></td>'
                    + '<td class="mono" style="font-size:11px">' + c.phone + '</td>'
                    + '<td>' + custBikes.map(function (b) { return '<div class="bnum" style="font-size:12px">' + b.plate + '</div><div style="font-size:10px;color:var(--text3);margin-bottom:3px">' + b.brand + ' ' + b.model + '</div>'; }).join('') + '</td>'
                    + '<td style="font-weight:700">' + c.jobs + '</td>'
                    + '<td style="font-weight:700;color:var(--orange)">₹' + c.spent.toLocaleString('en-IN') + '</td>'
                    + '<td style="font-size:11px;color:var(--text3)">' + c.last + '</td>'
                    + '<td><button class="btn btn-sm btn-s" onclick="viewCust(\'' + c.id + '\')">View</button></td>'
                    + '</tr>';
            }).join('');
        }

        function viewCust(id) {
            var c = customers.find(function (x) { return x.id === id; });
            var cb = bikes.filter(function (b) { return b.ownerId === id; });
            var cj = jobs.filter(function (j) { return j.custId === id; });
            document.getElementById('cd-title').textContent = c.name;
            document.getElementById('cd-content').innerHTML =
                '<div style="font-size:13px;line-height:2.2;background:var(--surface2);border-radius:9px;padding:12px;margin-bottom:12px">'
                + '<div><span style="color:var(--text3);min-width:110px;display:inline-block">Phone:</span><strong>' + c.phone + '</strong></div>'
                + '<div><span style="color:var(--text3);min-width:110px;display:inline-block">Address:</span>' + c.addr + '</div>'
                + '<div><span style="color:var(--text3);min-width:110px;display:inline-block">Total Jobs:</span><strong>' + c.jobs + '</strong></div>'
                + '<div><span style="color:var(--text3);min-width:110px;display:inline-block">Total Spent:</span><strong style="color:var(--orange)">₹' + c.spent.toLocaleString('en-IN') + '</strong></div>'
                + '<div><span style="color:var(--text3);min-width:110px;display:inline-block">Last Visit:</span>' + c.last + '</div>'
                + '</div>'
                + '<div style="font-size:12px;font-weight:700;color:var(--text2);text-transform:uppercase;letter-spacing:.06em;margin-bottom:8px">Registered Bikes</div>'
                + cb.map(function (b) {
                    return '<div style="background:var(--surface2);border:1px solid var(--border);border-radius:8px;padding:10px;margin-bottom:7px;display:flex;align-items:center;gap:12px">'
                        + '<div class="bnum">' + b.plate + '</div><div><div style="font-size:13px;font-weight:600">' + b.brand + ' ' + b.model + '</div><div style="font-size:11px;color:var(--text3)">' + b.year + ' · ' + b.cc + ' · ' + b.km.toLocaleString('en-IN') + ' km</div></div></div>';
                }).join('')
                + '<div style="font-size:12px;font-weight:700;color:var(--text2);text-transform:uppercase;letter-spacing:.06em;margin:10px 0 8px">Job History</div>'
                + cj.slice(0, 5).map(function (j) {
                    return '<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--border)">'
                        + '<div><span class="mono" style="font-size:10px;color:var(--orange)">' + j.id + '</span> <span style="font-size:12px">' + j.service + '</span></div>'
                        + '<div style="display:flex;align-items:center;gap:8px"><span style="font-size:11px;color:var(--text3)">' + j.date + '</span><span class="tag to">₹' + j.estCost + '</span></div>'
                        + '</div>';
                }).join('');
            openModal('cust-detail-modal');
        }

        // ======================== MECHANICS ========================
        function renderMechanics() {
            var active = mechanics.filter(function (m) { return m.active; });
            document.getElementById('mech-total').textContent = mechanics.length;
            document.getElementById('mech-active-count').textContent = active.length;
            document.getElementById('mech-cards').innerHTML = mechanics.map(function (m) {
                var mj = jobs.filter(function (j) { return j.mechId === m.id && (j.status === 'inprogress' || j.status === 'waiting'); }).length;
                return '<div class="mcard' + (m.active ? '' : ' inactive') + '">'
                    + (m.active ? '' : '<div class="inactive-badge">Inactive</div>')
                    + '<div style="display:flex;gap:11px;align-items:flex-start;margin-bottom:12px">'
                    + '<div style="width:44px;height:44px;border-radius:50%;background:' + m.color + ';display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:800;color:#fff;flex-shrink:0">' + m.ava + '</div>'
                    + '<div><div style="font-size:14px;font-weight:700">' + m.name + '</div><span class="tag to">' + m.spec + '</span></div>'
                    + '<div style="margin-left:auto"><span class="tag ' + (mj > 0 ? 'tb2' : 'tgr') + '">' + mj + ' active</span></div>'
                    + '</div>'
                    + '<div style="font-size:12px;line-height:2;color:var(--text2)">'
                    + '<div>📱 ' + m.phone + '</div>'
                    + '<div>⚙️ ' + m.exp + ' yrs exp · ' + m.spec + '</div>'
                    + '<div>🕐 ' + m.shift + '</div>'
                    + '<div>💰 ₹' + m.salary.toLocaleString('en-IN') + '/month</div>'
                    + '<div>🔧 ' + m.jobs + ' total jobs</div>'
                    + '</div>'
                    + '<div class="flex gap" style="margin-top:12px">'
                    + (m.active
                        ? '<button class="btn btn-sm btn-d" style="flex:1" onclick="toggleMech(\'' + m.id + '\')">Deactivate</button>'
                        : '<button class="btn btn-sm btn-g" style="flex:1" onclick="toggleMech(\'' + m.id + '\')">Activate</button>')
                    + '<button class="btn btn-sm btn-d" onclick="deleteMech(\'' + m.id + '\')">Delete</button>'
                    + '</div>'
                    + '</div>';
            }).join('');
        }

        function toggleMech(id) {
            var m = mechanics.find(function (x) { return x.id === id; });
            m.active = !m.active;
            renderMechanics(); populateMechSel();
            showToast((m.active ? '✓ Activated: ' : '⛔ Deactivated: ') + m.name);
        }

        function deleteMech(id) {
            var m = mechanics.find(function (x) { return x.id === id; });
            if (!confirm('Delete ' + m.name + '? Yeh permanent hai.')) return;
            mechanics = mechanics.filter(function (x) { return x.id !== id; });
            renderMechanics(); populateMechSel();
            showToast('🗑 Deleted: ' + m.name);
        }

        function saveMechanic() {
            var name = document.getElementById('nm-name').value.trim();
            var phone = document.getElementById('nm-phone').value.trim();
            var spec = document.getElementById('nm-spec').value;
            var exp = parseInt(document.getElementById('nm-exp').value) || 0;
            var shift = document.getElementById('nm-shift').value;
            var salary = parseInt(document.getElementById('nm-salary').value) || 0;
            if (!name || !phone) { showToast('Name aur phone required!'); return; }
            var cols = ['#ff6b2b', '#3b82f6', '#22c55e', '#f59e0b', '#8b5cf6', '#be185d'];
            var ava = name.split(' ').map(function (w) { return w[0]; }).join('').substring(0, 2).toUpperCase();
            var id = 'M00' + mechId;
            mechanics.push({ id: id, name: name, spec: spec, phone: phone, exp: exp, shift: shift, salary: salary, jobs: 0, ava: ava, color: cols[mechId % cols.length], active: true });
            mechId++;
            closeModal('new-mech-modal');
            ['nm-name', 'nm-phone', 'nm-exp', 'nm-salary'].forEach(function (i2) { var el = document.getElementById(i2); if (el) el.value = ''; });
            renderMechanics(); populateMechSel();
            showToast('✓ Mechanic added: ' + name);
        }

        function populateMechSel() {
            var opts = mechanics.filter(function (m) { return m.active; }).map(function (m) { return '<option value="' + m.id + '">' + m.name + '</option>'; }).join('');
            var el = document.getElementById('nj-mech');
            if (el) { var cur = el.value; el.innerHTML = '<option value="">— Select Mechanic —</option>' + opts; if (cur) el.value = cur; }
        }

        // ======================== PARTS ========================
        function renderParts() {
            var q = (document.getElementById('parts-q') || {}).value || '';
            q = q.toLowerCase();
            var cat = (document.getElementById('parts-cat-f') || {}).value || '';
            var list = parts.filter(function (p) { return (!q || p.name.toLowerCase().includes(q) || p.partNo.toLowerCase().includes(q)) && (!cat || p.cat === cat); });
            var lows = parts.filter(function (p) { return p.stock <= p.reorder; });
            document.getElementById('parts-alert-txt').textContent = lows.length + ' part' + (lows.length !== 1 ? 's' : '') + ' need reorder';
            document.getElementById('nb-parts').textContent = lows.length;
            document.getElementById('d-lowp').textContent = lows.length;
            document.getElementById('parts-body').innerHTML = list.map(function (p) {
                var low = p.stock <= p.reorder, crit = p.stock <= Math.floor(p.reorder / 2);
                return '<tr><td style="font-weight:600">' + p.name + '</td>'
                    + '<td><span class="tag tb2">' + p.cat + '</span></td>'
                    + '<td class="mono" style="font-size:10px;color:var(--text3)">' + p.partNo + '</td>'
                    + '<td><span style="font-weight:' + (low ? 700 : 400) + ';color:' + (crit ? 'var(--red)' : low ? 'var(--amber)' : 'var(--text)') + '">' + p.stock + ' units</span>'
                    + (low ? '<span class="tag ' + (crit ? 'tr' : 'ta') + '" style="margin-left:4px">' + (crit ? 'Critical' : 'Low') + '</span>' : '') + '</td>'
                    + '<td style="color:var(--text2)">₹' + p.costPrice + '</td>'
                    + '<td style="font-weight:700;color:var(--orange)">₹' + p.sellPrice + '</td>'
                    + '<td style="font-size:10px;color:var(--text3)">' + p.compat + '</td>'
                    + '<td><span class="tag ' + (p.stock > p.reorder ? 'tg' : 'tr') + '">' + (p.stock > p.reorder ? 'OK' : 'Reorder') + '</span></td>'
                    + '<td><button class="btn btn-sm btn-s" onclick="restockPart(\'' + p.id + '\')">Restock</button></td></tr>';
            }).join('');
        }

        function restockPart(id) {
            var p = parts.find(function (x) { return x.id === id; });
            var qty = prompt(p.name + '\nCurrent: ' + p.stock + '\nKitne units add karne hain?', '20');
            if (qty && !isNaN(qty) && parseInt(qty) > 0) { p.stock += parseInt(qty); renderParts(); showToast('✓ ' + p.name + ': ' + p.stock + ' units'); }
        }

        function savePart() {
            var name = document.getElementById('np-name').value.trim();
            var pno = document.getElementById('np-num').value.trim() || 'P-' + partId;
            var cat = document.getElementById('np-cat').value;
            var stock = parseInt(document.getElementById('np-stock').value) || 0;
            var reorder = parseInt(document.getElementById('np-reorder').value) || 5;
            var cost = parseFloat(document.getElementById('np-cost').value) || 0;
            var sell = parseFloat(document.getElementById('np-sell').value) || 0;
            var compat = document.getElementById('np-compat').value.trim() || 'All bikes';
            if (!name) { showToast('Part naam daalo!'); return; }
            parts.push({ id: 'P00' + partId++, name: name, cat: cat, partNo: pno, stock: stock, costPrice: cost, sellPrice: sell, compat: compat, reorder: reorder });
            closeModal('add-part-modal');
            ['np-name', 'np-num', 'np-stock', 'np-cost', 'np-sell', 'np-compat'].forEach(function (id2) { var el = document.getElementById(id2); if (el) el.value = ''; });
            renderParts(); showToast('✓ Part added: ' + name);
        }

        // ======================== SERVICE RATE CARD ========================
        function renderServices() {
            document.getElementById('svc-count').textContent = services.length;
            document.getElementById('svc-body').innerHTML = services.map(function (s) {
                return '<tr><td style="font-weight:600">' + s.name + '</td>'
                    + '<td><span class="tag tb2">' + s.cat + '</span></td>'
                    + '<td style="font-weight:800;color:var(--orange)">₹' + s.price + '</td>'
                    + '<td style="font-size:11px;color:var(--text3)">' + s.dur + '</td>'
                    + '<td style="white-space:nowrap">'
                    + '<button class="btn btn-sm btn-s" style="margin-right:4px" onclick="editSvcPrice(\'' + s.id + '\')">Edit Price</button>'
                    + '<button class="btn btn-sm btn-d" onclick="deleteSvc(\'' + s.id + '\')">Delete</button>'
                    + '</td></tr>';
            }).join('');
        }

        function editSvcPrice(id) {
            var s = services.find(function (x) { return x.id === id; });
            var np = prompt(s.name + '\nCurrent price: ₹' + s.price + '\nNaya price daalo:', s.price);
            if (np && !isNaN(np) && parseInt(np) >= 0) { s.price = parseInt(np); renderServices(); renderBillingChips(); showToast('✓ Price updated: ' + s.name + ' → ₹' + s.price); }
        }

        function deleteSvc(id) {
            var s = services.find(function (x) { return x.id === id; });
            if (!confirm('Delete service: ' + s.name + '?')) return;
            services = services.filter(function (x) { return x.id !== id; });
            renderServices(); renderBillingChips();
            showToast('🗑 Service deleted: ' + s.name);
        }

        function saveService() {
            var name = document.getElementById('ns-name').value.trim();
            var cat = document.getElementById('ns-cat').value;
            var price = parseFloat(document.getElementById('ns-price').value) || 0;
            var dur = document.getElementById('ns-dur').value.trim() || '—';
            var desc = document.getElementById('ns-desc').value.trim();
            if (!name || !price) { showToast('Name aur price required!'); return; }
            services.push({ id: 'S0' + (svcId < 10 ? '0' : '') + svcId++, name: name, cat: cat, price: price, dur: dur, desc: desc });
            closeModal('add-svc-modal');
            ['ns-name', 'ns-price', 'ns-dur', 'ns-desc'].forEach(function (id) { var el = document.getElementById(id); if (el) el.value = ''; });
            renderServices(); renderBillingChips();
            showToast('✓ Service added: ' + name + ' — ₹' + price);
        }

        // ======================== BILLING ========================
        function renderBillingChips() {
            var el = document.getElementById('svc-chips-billing');
            if (!el) return;
            el.innerHTML = services.map(function (s) {
                var sel = selectedSvcs[s.id];
                return '<div class="svc-chip' + (sel ? ' selected' : '') + '" onclick="toggleSvcChip(\'' + s.id + '\')">'
                    + '<span>' + s.name + '</span>'
                    + '<span class="svc-price">₹' + s.price + '</span>'
                    + (sel ? '<span style="font-size:11px;font-weight:700">×' + sel.qty + '</span>' : '')
                    + '</div>';
            }).join('');
        }

        function toggleSvcChip(id) {
            var s = services.find(function (x) { return x.id === id; });
            if (selectedSvcs[id]) {
                delete selectedSvcs[id];
            } else {
                selectedSvcs[id] = { id: id, name: s.name, qty: 1, price: s.price };
            }
            renderBillingChips();
            syncChipsToItems();
        }

        function syncChipsToItems() {
            // Remove all chip-based items, keep custom ones
            invItems = invItems.filter(function (it) { return it.custom; });
            // Add selected chips
            Object.values(selectedSvcs).forEach(function (sv) {
                invItems.push({ name: sv.name, qty: sv.qty, rate: sv.price, custom: false });
            });
            renderInvItems();
        }

        function populateJobSel() {
            var jobOpts = jobs.filter(function (j) { return j.status !== 'delivered'; }).map(function (j) { return '<option value="' + j.id + '">' + j.id + ' — ' + j.bike + ' (' + j.customer + ')</option>'; }).join('');
            var el = document.getElementById('inv-job');
            if (el) { var cur = el.value; el.innerHTML = '<option value="">— Select Job —</option>' + jobOpts; if (cur) el.value = cur; }
        }

        function onJobSelect() {
            var el = document.getElementById('inv-job');
            if (!el || !el.value) { document.getElementById('inv-cust').value = ''; currentInvJob = null; return; }
            var j = jobs.find(function (x) { return x.id === el.value; });
            if (j) { document.getElementById('inv-cust').value = j.customer; currentInvJob = j; }
            refreshInvPreview();
        }

        // ---- SMART PART SEARCH ----
        var _selPart = null; // currently selected part from stock

        function onPartSearch() {
            var q = (document.getElementById('inv-part-name').value || '').toLowerCase().trim();
            var dd = document.getElementById('part-suggestions');
            _selPart = null;
            document.getElementById('inv-rate').value = '';
            document.getElementById('inv-itotal').value = '';
            document.getElementById('inv-stock-info').style.display = 'none';

            if (!q || q.length < 1) { dd.style.display = 'none'; return; }

            var matches = parts.filter(function (p) {
                return p.name.toLowerCase().includes(q) || p.cat.toLowerCase().includes(q) || p.partNo.toLowerCase().includes(q);
            });

            if (!matches.length) {
                dd.innerHTML = '<div style="padding:10px 12px;font-size:12px;color:var(--text3)">No parts found — custom naam likhte raho</div>';
                dd.style.display = 'block';
                return;
            }

            var html = '';
            for (var i = 0; i < matches.length; i++) {
                var p = matches[i];
                var low = p.stock <= p.reorder;
                var stockColor = low ? '#ef4444' : '#22c55e';
                html += '<div class="part-sugg-item" data-id="' + p.id + '" style="padding:10px 12px;cursor:pointer;border-bottom:1px solid rgba(255,255,255,.07);display:flex;justify-content:space-between;align-items:center;font-size:13px;">';
                html += '<div>';
                html += '<div style="font-weight:700;color:#f0f4ff">' + p.name + '</div>';
                html += '<div style="font-size:10px;color:#4a5568">' + p.cat + ' &nbsp;·&nbsp; #' + p.partNo + ' &nbsp;·&nbsp; Stock: <span style="color:' + stockColor + '">' + p.stock + ' units</span></div>';
                html += '</div>';
                html += '<div style="text-align:right;flex-shrink:0;margin-left:12px">';
                html += '<div style="font-weight:800;color:#ff6b2b;font-size:14px">&#x20B9;' + p.sellPrice + '</div>';
                html += '<div style="font-size:10px;color:#4a5568">sell price</div>';
                html += '</div>';
                html += '</div>';
            }
            dd.innerHTML = html;
            dd.style.display = 'block';

            // Attach click + hover events
            var items = dd.querySelectorAll('.part-sugg-item');
            for (var j = 0; j < items.length; j++) {
                (function (el) {
                    el.addEventListener('mouseover', function () { el.style.background = 'rgba(255,107,43,.1)'; });
                    el.addEventListener('mouseout', function () { el.style.background = ''; });
                    el.addEventListener('click', function () { selectPart(el.getAttribute('data-id')); });
                })(items[j]);
            }
        }

        function selectPart(id) {
            var p = parts.find(function (x) { return x.id === id; });
            _selPart = p;
            document.getElementById('inv-part-name').value = p.name;
            document.getElementById('inv-rate').value = p.sellPrice;
            document.getElementById('part-suggestions').style.display = 'none';
            calcPartTotal();
            var low = p.stock <= p.reorder;
            var si = document.getElementById('inv-stock-info');
            document.getElementById('inv-stock-txt').innerHTML =
                '⚙️ <strong>' + p.name + '</strong> — Stock: <strong style="color:' + (low ? 'var(--red)' : 'var(--green)') + '">' + p.stock + ' units</strong>'
                + ' &nbsp;|&nbsp; Cost: ₹' + p.costPrice + ' &nbsp;|&nbsp; Sell: ₹' + p.sellPrice
                + (low ? ' &nbsp;<strong style="color:var(--red)">⚠ Low Stock!</strong>' : '');
            si.style.display = 'block';
            document.getElementById('inv-qty').focus();
        }

        function calcPartTotal() {
            var qty = parseFloat(document.getElementById('inv-qty').value) || 0;
            var rate = parseFloat(document.getElementById('inv-rate').value) || 0;
            document.getElementById('inv-itotal').value = (qty && rate) ? '₹' + Math.round(qty * rate).toLocaleString('en-IN') : '';
        }

        function addPartItem() {
            var name = document.getElementById('inv-part-name').value.trim();
            var qty = parseInt(document.getElementById('inv-qty').value) || 0;
            var rate = parseFloat(document.getElementById('inv-rate').value) || 0;
            if (!name) { showToast('Part naam daalo ya select karo!'); return; }
            if (!rate || rate <= 0) { showToast('Rate daalo!'); return; }
            if (!qty || qty <= 0) { showToast('Qty daalo!'); return; }
            invItems.push({ name: name, qty: qty, rate: rate, custom: true, partId: _selPart ? _selPart.id : null });
            // Reset
            document.getElementById('inv-part-name').value = '';
            document.getElementById('inv-rate').value = '';
            document.getElementById('inv-qty').value = 1;
            document.getElementById('inv-itotal').value = '';
            document.getElementById('inv-stock-info').style.display = 'none';
            document.getElementById('part-suggestions').style.display = 'none';
            _selPart = null;
            renderInvItems();
            showToast('✓ ' + name + ' added to bill');
        }

        // Close suggestions on outside click
        document.addEventListener('click', function (e) {
            var dd = document.getElementById('part-suggestions');
            if (dd && !dd.contains(e.target) && e.target.id !== 'inv-part-name') dd.style.display = 'none';
        });

        function removeInvItem(i) { invItems.splice(i, 1); renderInvItems(); }

        function renderInvItems() {
            var el = document.getElementById('inv-items-wrap');
            if (!invItems.length) { el.innerHTML = ''; calcInvTotal(); refreshInvPreview(); return; }
            el.innerHTML = '<div style="margin-bottom:10px">'
                + '<div style="display:grid;grid-template-columns:2fr 55px 75px 80px 26px;gap:6px;padding:5px 0;font-size:9px;font-weight:700;color:var(--text3);text-transform:uppercase;border-bottom:1px solid var(--border);margin-bottom:4px"><span>Item</span><span style="text-align:center">Qty</span><span style="text-align:right">Rate</span><span style="text-align:right">Total</span><span></span></div>'
                + invItems.map(function (it, i) {
                    return '<div style="display:grid;grid-template-columns:2fr 55px 75px 80px 26px;gap:6px;align-items:center;padding:6px 0;border-bottom:1px solid var(--border)">'
                        + '<span style="font-size:12px;font-weight:600">' + it.name + '</span>'
                        + '<span style="font-size:12px;text-align:center;color:var(--text2)">' + it.qty + '</span>'
                        + '<span style="font-size:12px;text-align:right;color:var(--text2)">₹' + it.rate + '</span>'
                        + '<span style="font-size:12px;font-weight:700;color:var(--orange);text-align:right">₹' + Math.round(it.qty * it.rate).toLocaleString('en-IN') + '</span>'
                        + '<button style="width:22px;height:22px;border-radius:4px;background:var(--rl);color:var(--red);border:1px solid var(--rm);cursor:pointer;font-size:11px" onclick="removeInvItem(' + i + ')">✕</button>'
                        + '</div>';
                }).join('') + '</div>';
            calcInvTotal(); refreshInvPreview();
        }

        function calcInvTotal() {
            var sub = invItems.reduce(function (a, b) { return a + b.qty * b.rate; }, 0);
            var disc = parseFloat((document.getElementById('inv-disc') || {}).value) || 0;
            var total = sub - disc;
            document.getElementById('inv-sub').textContent = '₹' + Math.round(sub).toLocaleString('en-IN');
            document.getElementById('inv-total').textContent = '₹' + Math.round(total).toLocaleString('en-IN');
            refreshInvPreview();
        }

        function refreshInvPreview() {
            var j = currentInvJob;
            var cust = j ? j.customer : '—';
            var bike = j ? j.bike : '—';
            var bmodel = j ? j.bikeModel : '—';
            var disc = parseFloat((document.getElementById('inv-disc') || {}).value) || 0;
            var sub = invItems.reduce(function (a, b) { return a + b.qty * b.rate; }, 0);
            var total = Math.round(sub - disc);
            var num = 'INV00' + invId;
            var today = fmtDate(new Date());
            document.getElementById('inv-preview').innerHTML =
                '<div style="text-align:center;font-weight:700;font-size:12px;color:var(--text)">🏍 Sharma Bike Works</div>'
                + '<div style="text-align:center;font-size:9px;color:var(--text3)">Workshop Invoice · ' + today + '</div>'
                + '<div style="border-top:1px dashed var(--border2);margin:7px 0"></div>'
                + '<div style="font-size:11px;color:var(--text2)"><span style="color:var(--text3)">Invoice:</span> <strong style="color:var(--orange)">' + num + '</strong></div>'
                + '<div style="font-size:11px;color:var(--text2)"><span style="color:var(--text3)">Customer:</span> <strong style="color:var(--text)">' + cust + '</strong></div>'
                + '<div style="font-size:11px;color:var(--text2)"><span style="color:var(--text3)">Bike:</span> <strong style="color:var(--orange)">' + bike + '</strong> (' + bmodel + ')</div>'
                + '<div style="border-top:1px dashed var(--border2);margin:7px 0"></div>'
                + (invItems.length ? invItems.map(function (it) { return '<div style="display:flex;justify-content:space-between;font-size:11px;color:var(--text2);margin-bottom:2px"><span>' + it.name + ' ×' + it.qty + '</span><span style="font-weight:700;color:var(--text)">₹' + Math.round(it.qty * it.rate).toLocaleString('en-IN') + '</span></div>'; }).join('') : '<div style="color:var(--text3);font-size:11px">Services select karo ya custom item daalo...</div>')
                + '<div style="border-top:1px dashed var(--border2);margin:7px 0"></div>'
                + '<div style="display:flex;justify-content:space-between;font-size:11px;color:var(--text2)"><span>Subtotal</span><span>₹' + Math.round(sub).toLocaleString('en-IN') + '</span></div>'
                + (disc > 0 ? '<div style="display:flex;justify-content:space-between;font-size:11px;color:var(--red)"><span>Discount</span><span>−₹' + disc.toLocaleString('en-IN') + '</span></div>' : '')
                + '<div style="display:flex;justify-content:space-between;font-size:14px;font-weight:800;padding-top:7px;border-top:1px solid var(--border2);margin-top:4px"><span style="color:var(--text)">TOTAL</span><span style="color:var(--orange)">₹' + total.toLocaleString('en-IN') + '</span></div>'
                + '<div style="text-align:center;margin-top:9px;font-size:9px;color:var(--text3)">Safe ride karo 🏍 Thank you!</div>';
        }

        function saveInvoice() {
            if (!invItems.length) { showToast('Koi service/item select nahi kiya!'); return; }
            var j = currentInvJob;
            var cust = j ? j.customer : 'Walk-in';
            var bike = j ? j.bike : '—';
            var sub = invItems.reduce(function (a, b) { return a + b.qty * b.rate; }, 0);
            var disc = parseFloat(document.getElementById('inv-disc').value) || 0;
            var total = Math.round(sub - disc);
            var inv = { id: 'INV00' + invId++, date: fmtDate(new Date()), customer: cust, bike: bike, bikeModel: j ? j.bikeModel : '—', items: JSON.parse(JSON.stringify(invItems)), disc: disc, sub: sub, total: total };
            invoices.unshift(inv);
            if (j) { j.status = 'done'; var uc = customers.find(function (c) { return c.id === j.custId; }); if (uc) { uc.spent += total; } }
            clearInvoice();
            renderInvHistory(); renderDashboard(); renderCustomers();
            showToast('✓ Invoice ' + inv.id + ' saved — ₹' + total.toLocaleString('en-IN'));
        }

        function clearInvoice() {
            invItems = []; selectedSvcs = {};
            document.getElementById('inv-items-wrap').innerHTML = '';
            if (document.getElementById('inv-job')) document.getElementById('inv-job').value = '';
            if (document.getElementById('inv-cust')) document.getElementById('inv-cust').value = '';
            if (document.getElementById('inv-disc')) document.getElementById('inv-disc').value = 0;
            document.getElementById('inv-sub').textContent = '₹0';
            document.getElementById('inv-total').textContent = '₹0';
            if (document.getElementById('inv-part-name')) document.getElementById('inv-part-name').value = '';
            if (document.getElementById('inv-rate')) document.getElementById('inv-rate').value = '';
            if (document.getElementById('inv-qty')) document.getElementById('inv-qty').value = 1;
            if (document.getElementById('inv-itotal')) document.getElementById('inv-itotal').value = '';
            if (document.getElementById('inv-stock-info')) document.getElementById('inv-stock-info').style.display = 'none';
            if (document.getElementById('part-suggestions')) document.getElementById('part-suggestions').style.display = 'none';
            _selPart = null; currentInvJob = null;
            renderBillingChips();
            refreshInvPreview();
        }

        function renderInvHistory() {
            document.getElementById('inv-hist-count').textContent = invoices.length;
            document.getElementById('inv-hist-body').innerHTML = invoices.map(function (inv, i) {
                return '<tr><td><span class="mono" style="font-size:10px;color:var(--orange)">' + inv.id + '</span></td>'
                    + '<td style="font-size:12px;font-weight:600">' + inv.customer + '</td>'
                    + '<td><span class="bnum" style="font-size:12px">' + inv.bike + '</span></td>'
                    + '<td style="font-weight:700;color:var(--orange)">₹' + Math.round(inv.total).toLocaleString('en-IN') + '</td>'
                    + '<td style="font-size:10px;color:var(--text3)">' + inv.date + '</td>'
                    + '<td><button class="btn btn-xs btn-p" onclick="printInv(' + i + ')">🖨 PDF</button></td></tr>';
            }).join('');
        }

        function printInvPreview() {
            if (!invItems.length) { showToast('Items add karo pehle!'); return; }
            var j = currentInvJob;
            var sub = invItems.reduce(function (a, b) { return a + b.qty * b.rate; }, 0);
            var disc = parseFloat(document.getElementById('inv-disc').value) || 0;
            printInvObj({ id: 'INV00' + invId, date: fmtDate(new Date()), customer: j ? j.customer : 'Walk-in', bike: j ? j.bike : '—', bikeModel: j ? j.bikeModel : '—', items: invItems, disc: disc, sub: sub, total: Math.round(sub - disc) });
        }
        function printInv(idx) { printInvObj(invoices[idx]); }

        function printInvObj(inv) {
            // Build invoice HTML
            var rows = inv.items.map(function (it) {
                return '<tr><td>' + it.name + '</td><td style="text-align:center">' + it.qty + '</td>'
                    + '<td style="text-align:right">&#8377;' + it.rate + '</td>'
                    + '<td style="text-align:right"><strong>&#8377;' + Math.round(it.qty * it.rate).toLocaleString('en-IN') + '</strong></td></tr>';
            }).join('');

            var html = '<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Invoice ' + inv.id + '</title>'
                + '<style>'
                + '*{box-sizing:border-box;margin:0;padding:0}'
                + 'body{font-family:Arial,sans-serif;padding:20px;max-width:500px;margin:0 auto;font-size:13px;color:#000}'
                + '.head{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #000;padding-bottom:12px;margin-bottom:14px}'
                + 'h1{font-size:18px;font-weight:900;margin-bottom:3px}'
                + 'h3{font-size:11px;color:#555;font-weight:400;margin-bottom:2px}'
                + '.inv-lbl{font-size:20px;font-weight:900;color:#ff6b2b}'
                + '.inv-id{font-size:11px;color:#555}'
                + '.info{font-size:12px;line-height:1.9;margin-bottom:14px}'
                + 'table{width:100%;border-collapse:collapse;margin:12px 0}'
                + 'th{background:#f4f4f4;padding:7px 9px;text-align:left;font-size:10px;text-transform:uppercase;letter-spacing:.05em;border-bottom:2px solid #000}'
                + 'td{padding:7px 9px;border-bottom:1px solid #eee;font-size:12px}'
                + '.tot-row td{font-size:14px;font-weight:900;border-top:2px solid #000;border-bottom:none}'
                + '.tot-row td:last-child{color:#ff6b2b}'
                + '.footer{margin-top:18px;border-top:1px dashed #ccc;padding-top:10px;display:flex;justify-content:space-between;font-size:11px;color:#555}'
                + '@media print{'
                + '@page{margin:0.8cm;size:A5}'
                + 'body{padding:0}'
                + '}'
                + '</style></head><body>'
                + '<div class="head">'
                + '<div><h1>Sharma Bike Works</h1><h3>Civil Lines, Meerut</h3><h3>&#128222; 9876543210</h3></div>'
                + '<div style="text-align:right"><div class="inv-lbl">INVOICE</div><div class="inv-id">#' + inv.id + '</div><div class="inv-id">' + inv.date + '</div></div>'
                + '</div>'
                + '<div class="info"><strong>Customer:</strong> ' + inv.customer + '<br>'
                + '<strong>Bike:</strong> <span style="font-weight:900;color:#ff6b2b">' + inv.bike + '</span> (' + inv.bikeModel + ')</div>'
                + '<table><thead><tr>'
                + '<th>Service / Part</th><th style="text-align:center">Qty</th>'
                + '<th style="text-align:right">Rate</th><th style="text-align:right">Amount</th>'
                + '</tr></thead><tbody>' + rows + '</tbody>'
                + '<tfoot>'
                + '<tr><td colspan="3" style="text-align:right;color:#555;padding:6px 9px">Subtotal</td><td style="text-align:right;padding:6px 9px">&#8377;' + Math.round(inv.sub).toLocaleString('en-IN') + '</td></tr>'
                + (inv.disc > 0 ? '<tr><td colspan="3" style="text-align:right;color:#c00;padding:5px 9px">Discount</td><td style="text-align:right;color:#c00;padding:5px 9px">&#8722;&#8377;' + Math.round(inv.disc).toLocaleString('en-IN') + '</td></tr>' : '')
                + '<tr class="tot-row"><td colspan="3" style="text-align:right;padding:9px">TOTAL</td><td style="text-align:right;padding:9px">&#8377;' + Math.round(inv.total).toLocaleString('en-IN') + '</td></tr>'
                + '</tfoot></table>'
                + '<div class="footer"><div>Safe ride karo - Thank you for visiting!</div>'
                + '<div style="text-align:right">Signature<br><br>___________</div></div>'
                + '</body></html>';

            // Show print modal in-page (works on all devices including mobile)
            var existing = document.getElementById('print-modal-ov');
            if (existing) existing.remove();

            var ov = document.createElement('div');
            ov.id = 'print-modal-ov';
            ov.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.75);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px';

            var box = document.createElement('div');
            box.style.cssText = 'background:#fff;border-radius:14px;width:100%;max-width:540px;max-height:92vh;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 8px 40px rgba(0,0,0,.5)';

            var header = document.createElement('div');
            header.style.cssText = 'display:flex;align-items:center;justify-content:space-between;padding:14px 18px;border-bottom:1px solid #eee;flex-shrink:0';
            header.innerHTML =
                '<span style="font-weight:700;font-size:14px;color:#000">Invoice — ' + inv.id + '</span>'
                + '<div style="display:flex;gap:8px">'
                + '<button onclick="doPrintFrame()" style="padding:8px 16px;background:#ff6b2b;color:#fff;border:none;border-radius:7px;font-size:13px;font-weight:700;cursor:pointer">🖨 Print / PDF</button>'
                + '<button onclick="document.getElementById(\'print-modal-ov\').remove()" style="padding:8px 12px;background:#f1f1f1;border:none;border-radius:7px;font-size:13px;cursor:pointer">✕ Close</button>'
                + '</div>';

            var iframe = document.createElement('iframe');
            iframe.id = 'print-iframe';
            iframe.style.cssText = 'flex:1;border:none;width:100%;min-height:400px';

            box.appendChild(header);
            box.appendChild(iframe);
            ov.appendChild(box);
            document.body.appendChild(ov);

            // Write HTML into iframe
            iframe.contentDocument.open();
            iframe.contentDocument.write(html);
            iframe.contentDocument.close();

            // Close on outside click
            ov.addEventListener('click', function (e) { if (e.target === ov) ov.remove(); });
        }

        function doPrintFrame() {
            var iframe = document.getElementById('print-iframe');
            if (iframe) iframe.contentWindow.print();
        }

        // ======================== EXPENSES ========================
        function renderExpenses() {
            var total = expenses.reduce(function (a, b) { return a + b.amt; }, 0);
            var pt = expenses.filter(function (e) { return e.cat === 'Parts Purchase'; }).reduce(function (a, b) { return a + b.amt; }, 0);
            document.getElementById('exp-total').textContent = '₹' + total.toLocaleString('en-IN');
            document.getElementById('exp-parts-total').textContent = '₹' + pt.toLocaleString('en-IN');
            document.getElementById('exp-body').innerHTML = expenses.map(function (e) {
                return '<tr><td style="font-size:11px">' + e.date + '</td><td><span class="tag ta">' + e.cat + '</span></td>'
                    + '<td>' + e.desc + '</td><td style="font-weight:700;color:var(--red)">₹' + e.amt.toLocaleString('en-IN') + '</td><td style="color:var(--text2)">' + e.to + '</td></tr>';
            }).join('');
        }

        function saveExpense() {
            var cat = document.getElementById('ne-cat').value;
            var amt = parseFloat(document.getElementById('ne-amt').value) || 0;
            var desc = document.getElementById('ne-desc').value.trim();
            var to = document.getElementById('ne-to').value.trim();
            if (!amt || !desc) { showToast('Amount aur description required!'); return; }
            expenses.unshift({ date: fmtDate(new Date()), cat: cat, desc: desc, amt: amt, to: to || '—' });
            closeModal('add-exp-modal');
            ['ne-amt', 'ne-desc', 'ne-to'].forEach(function (id) { var el = document.getElementById(id); if (el) el.value = ''; });
            renderExpenses(); showToast('✓ Expense saved: ₹' + amt.toLocaleString('en-IN'));
        }

        // ======================== REPORTS ========================
        function renderReports() {
            var months = ['Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'];
            var vals = [52000, 61000, 58000, 74000, 68000, 79000, 84000];
            var mx = Math.max.apply(null, vals);
            document.getElementById('rep-chart').innerHTML = months.map(function (m, i) {
                return '<div class="bw"><div class="bval">' + Math.round(vals[i] / 1000) + 'k</div>'
                    + '<div class="bar" style="height:' + Math.round(vals[i] / mx * 100) + '%;background:' + (i === 6 ? 'var(--orange)' : 'var(--surface3)') + '"></div>'
                    + '<div class="blbl">' + m + '</div></div>';
            }).join('');
            var svcs = [['General Service', 42, 50], ['Engine Repair', 24, 28], ['Brake/Tyre', 18, 21], ['Electrical', 10, 12], ['Body Work', 6, 7]];
            document.getElementById('rep-svcs').innerHTML = svcs.map(function (s) {
                return '<div style="padding:8px 0;border-bottom:1px solid var(--border);display:flex;align-items:center;gap:10px">'
                    + '<div style="flex:1"><div style="font-size:12px;font-weight:600;margin-bottom:3px">' + s[0] + '</div>'
                    + '<div class="pb"><div class="pf" style="width:' + s[2] + '%;background:var(--orange)"></div></div></div>'
                    + '<span style="font-size:13px;font-weight:800;color:var(--orange);min-width:32px;text-align:right">' + s[1] + '%</span></div>';
            }).join('');
            var brands = [['Hero', 38, '#ff6b2b'], ['Honda', 26, '#3b82f6'], ['Bajaj', 20, '#22c55e'], ['TVS', 10, '#f59e0b'], ['Others', 6, '#8b5cf6']];
            document.getElementById('rep-brands').innerHTML = brands.map(function (b) {
                return '<div style="margin-bottom:9px"><div class="flex jb ic" style="margin-bottom:3px;font-size:12px"><span style="font-weight:600">' + b[0] + '</span><span style="font-weight:700">' + b[1] + '%</span></div>'
                    + '<div class="pb"><div class="pf" style="width:' + b[1] * 2 + '%;background:' + b[2] + '"></div></div></div>';
            }).join('');
            document.getElementById('rep-mechs').innerHTML = mechanics.map(function (m) {
                var mj = jobs.filter(function (j) { return j.mechId === m.id; }).length;
                return '<div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--border)">'
                    + '<div style="width:34px;height:34px;border-radius:50%;background:' + m.color + ';display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:800;color:#fff">' + m.ava + '</div>'
                    + '<div style="flex:1"><div style="font-size:12px;font-weight:600;margin-bottom:3px">' + m.name + '</div>'
                    + '<div class="pb"><div class="pf" style="width:' + Math.round(mj / (jobs.length || 1) * 100) + '%;background:var(--orange)"></div></div></div>'
                    + '<span style="font-size:12px;font-weight:700;color:var(--orange);min-width:44px;text-align:right">' + mj + ' jobs</span></div>';
            }).join('');
        }

        // ======================== HELPERS ========================
        function fmtDate(d) { return d.toLocaleDateString('en-IN', { day: '2-digit', month: '2-digit', year: 'numeric' }); }
        function openModal(id) { document.getElementById(id).classList.add('open'); }
        function closeModal(id) { document.getElementById(id).classList.remove('open'); }
        document.querySelectorAll('.modal-ov').forEach(function (m) { m.addEventListener('click', function (e) { if (e.target === m) m.classList.remove('open'); }); });
        function showToast(msg) { var t = document.getElementById('toast'); t.textContent = msg; t.classList.add('show'); setTimeout(function () { t.classList.remove('show'); }, 3000); }

        // ======================== SIDEBAR (MOBILE) ========================
        function toggleSidebar() {
            var sb = document.getElementById('sidebar');
            var ov = document.getElementById('sidebar-overlay');
            var hb = document.getElementById('hamburger');
            var isOpen = sb.classList.contains('open');
            if (isOpen) {
                sb.classList.remove('open');
                ov.classList.remove('open');
                hb.classList.remove('open');
            } else {
                sb.classList.add('open');
                ov.classList.add('open');
                hb.classList.add('open');
            }
        }

        function closeSidebar() {
            document.getElementById('sidebar').classList.remove('open');
            document.getElementById('sidebar-overlay').classList.remove('open');
            document.getElementById('hamburger').classList.remove('open');
        }

        // ======================== INIT ========================
        document.getElementById('date-badge').textContent = new Date().toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
        renderDashboard();
        renderJobs();
        renderCustomers();
        renderMechanics();
        renderParts();
        renderServices();
        renderInvHistory();
        renderExpenses();
        renderReports();
        populateMechSel();
        populateJobSel();
