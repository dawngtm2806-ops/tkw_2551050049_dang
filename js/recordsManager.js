/**
 * Module Quản lý Bản ghi (Fetch, State -> Render, Debounce, CRUD, Safe DOM)
 */
export function initRecordsManager() {
  const container = document.getElementById('records-container');
  if (!container) return;

  const searchInput = document.getElementById('search-input');
  const categoryFilter = document.getElementById('category-filter');
  const sortSelect = document.getElementById('sort-select');
  const recordForm = document.getElementById('record-form');

  const nameInput = document.getElementById('course-name');
  const categorySelect = document.getElementById('course-category');
  const studentsInput = document.getElementById('course-students');

  // Khai báo State
  let state = {
    loading: true,
    error: null,
    records: [],
    searchQuery: '',
    selectedCategory: 'all',
    sortOrder: 'default'
  };

  // 1. Tải dữ liệu ban đầu từ LocalStorage hoặc Fetch JSON
  async function loadData() {
    const localData = localStorage.getItem('f4f_records');
    if (localData) {
      try {
        state.records = JSON.parse(localData);
        state.loading = false;
        render();
        return;
      } catch (e) {
        localStorage.removeItem('f4f_records');
      }
    }

    try {
      state.loading = true;
      render();
      const res = await fetch('../data/records.json');
      if (!res.ok) throw new Error('Không thể tải dữ liệu từ máy chủ (Mã lỗi ' + res.status + ')');
      const data = await res.json();
      state.records = data;
      saveLocal(data);
      state.loading = false;
    } catch (err) {
      state.loading = false;
      state.error = err.message || 'Đã có lỗi xảy ra khi tải dữ liệu.';
    }
    render();
  }

  function saveLocal(data) {
    localStorage.setItem('f4f_records', JSON.stringify(data));
  }

  // 2. Debounce Utility
  function debounce(func, delay = 300) {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => func(...args), delay);
    };
  }

  // 3. Xử lý sự kiện Tìm kiếm, Lọc, Sắp xếp
  if (searchInput) {
    searchInput.addEventListener('input', debounce((e) => {
      state.searchQuery = e.target.value.trim().toLowerCase();
      render();
    }, 300));
  }

  if (categoryFilter) {
    categoryFilter.addEventListener('change', (e) => {
      state.selectedCategory = e.target.value;
      render();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      state.sortOrder = e.target.value;
      render();
    });
  }

  // 4. Lọc và Sắp xếp kết hợp (Filter & Sort Pipeline)
  function getFilteredRecords() {
    return state.records
      .filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(state.searchQuery);
        const matchesCategory = state.selectedCategory === 'all' || item.category === state.selectedCategory;
        return matchesSearch && matchesCategory;
      })
      .sort((a, b) => {
        if (state.sortOrder === 'asc') return a.students - b.students;
        if (state.sortOrder === 'desc') return b.students - a.students;
        return 0;
      });
  }

  // 5. Hàm Render theo State (Đủ 4 trạng thái)
  function render() {
    container.replaceChildren(); // Xóa sạch nội dung cũ

    // Trạng thái 1: Loading (Khung xương / Skeleton)
    if (state.loading) {
      const skeleton = document.createElement('div');
      skeleton.className = 'space-y-4 animate-pulse';
      for (let i = 0; i < 3; i++) {
        const line = document.createElement('div');
        line.className = 'h-12 bg-slate-700/30 rounded';
        skeleton.appendChild(line);
      }
      container.appendChild(skeleton);
      return;
    }

    // Trạng thái 2: Error
    if (state.error) {
      const errBox = document.createElement('div');
      errBox.className = 'p-4 bg-red-500/10 border border-red-500/30 rounded text-red-500 text-center';
      errBox.textContent = 'Lỗi: ' + state.error;
      container.appendChild(errBox);
      return;
    }

    const filtered = getFilteredRecords();

    // Trạng thái 3: Empty (Rỗng)
    if (filtered.length === 0) {
      const emptyBox = document.createElement('div');
      emptyBox.className = 'py-8 text-center text-slate-400';
      emptyBox.textContent = 'Không tìm thấy bản ghi phù hợp nào.';
      container.appendChild(emptyBox);
      return;
    }

    // Trạng thái 4: Có Dữ Liệu -> Tạo bảng an toàn bằng DOM API
    const table = document.createElement('table');
    table.className = 'w-full text-left border-collapse';

    const thead = document.createElement('thead');
    thead.className = 'border-b border-slate-700/50 text-slate-400 text-xs uppercase';
    const trHead = document.createElement('tr');
    ['Tên khóa học', 'Danh mục', 'Số học viên', 'Hành động'].forEach(text => {
      const th = document.createElement('th');
      th.className = 'py-3 px-2';
      th.textContent = text;
      trHead.appendChild(th);
    });
    thead.appendChild(trHead);
    table.appendChild(thead);

    const tbody = document.createElement('tbody');
    tbody.className = 'divide-y divide-slate-700/30 text-sm';

    filtered.forEach(item => {
      const tr = document.createElement('tr');

      const tdName = document.createElement('td');
      tdName.className = 'py-3 px-2 font-medium';
      tdName.textContent = item.name; // Tránh innerHTML XSS

      const tdCat = document.createElement('td');
      tdCat.className = 'py-3 px-2';
      tdCat.textContent = item.category;

      const tdStudents = document.createElement('td');
      tdStudents.className = 'py-3 px-2';
      tdStudents.textContent = new Intl.NumberFormat('vi-VN').format(item.students) + ' học viên';

      const tdAction = document.createElement('td');
      tdAction.className = 'py-3 px-2';

      const btnDelete = document.createElement('button');
      btnDelete.type = 'button';
      btnDelete.className = 'px-3 py-1 bg-red-500/20 text-red-400 hover:bg-red-500/30 rounded text-xs font-semibold cursor-pointer';
      btnDelete.textContent = 'Xóa';
      btnDelete.addEventListener('click', () => deleteRecord(item.id));

      tdAction.appendChild(btnDelete);

      tr.appendChild(tdName);
      tr.appendChild(tdCat);
      tr.appendChild(tdStudents);
      tr.appendChild(tdAction);

      tbody.appendChild(tr);
    });

    table.appendChild(tbody);
    container.appendChild(table);
  }

  // 6. Xóa bản ghi
  function deleteRecord(id) {
    state.records = state.records.filter(r => r.id !== id);
    saveLocal(state.records);
    render();
  }

  // 7. Form Validation & Thêm Bản Ghi Mới
  if (recordForm) {
    recordForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Reset lỗi cũ
      const fields = [
        { input: nameInput, errEl: document.getElementById('err-course-name') },
        { input: categorySelect, errEl: document.getElementById('err-course-category') },
        { input: studentsInput, errEl: document.getElementById('err-course-students') }
      ];

      fields.forEach(f => {
        if (f.input) f.input.removeAttribute('aria-invalid');
        if (f.errEl) {
          f.errEl.textContent = '';
          f.errEl.classList.add('hidden');
        }
      });

      let isValid = true;
      let firstErrorInput = null;

      // Kiểm tra tên khóa học
      if (!nameInput.value.trim()) {
        showError(nameInput, document.getElementById('err-course-name'), 'Vui lòng nhập tên khóa học bằng tiếng Việt.');
        isValid = false;
        if (!firstErrorInput) firstErrorInput = nameInput;
      }

      // Kiểm tra danh mục
      if (!categorySelect.value) {
        showError(categorySelect, document.getElementById('err-course-category'), 'Vui lòng chọn danh mục phù hợp.');
        isValid = false;
        if (!firstErrorInput) firstErrorInput = categorySelect;
      }

      // Kiểm tra số lượng học viên
      const studentsVal = parseInt(studentsInput.value, 10);
      if (isNaN(studentsVal) || studentsVal < 1) {
        showError(studentsInput, document.getElementById('err-course-students'), 'Số lượng học viên phải là một số nguyên dương hợp lệ.');
        isValid = false;
        if (!firstErrorInput) firstErrorInput = studentsInput;
      }

      // Nếu có lỗi -> focus ô lỗi đầu tiên
      if (!isValid) {
        if (firstErrorInput) firstErrorInput.focus();
        return;
      }

      // Nếu hợp lệ -> Thêm bản ghi mới
      const newRecord = {
        id: Date.now().toString(),
        name: nameInput.value.trim(),
        category: categorySelect.value,
        status: 'active',
        students: studentsVal
      };

      state.records.unshift(newRecord);
      saveLocal(state.records);
      recordForm.reset();
      render();
    });
  }

  function showError(inputEl, errEl, message) {
    inputEl.setAttribute('aria-invalid', 'true');
    if (errEl) {
      errEl.textContent = message; // Đảm bảo tiếng Việt rõ ràng
      errEl.classList.remove('hidden');
    }
  }

  // Chạy lần đầu
  loadData();
}