import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { FilterMatchMode } from 'primereact/api';
import { Tag } from 'primereact/tag';
import { ConfirmDialog, confirmDialog } from 'primereact/confirmdialog';
import { ProgressSpinner } from 'primereact/progressspinner';
import { AuthContext } from '../context/AuthContext';
import { getStudents, deleteStudent } from '../services/studentService';

const StudentList = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    global: { value: null, matchMode: FilterMatchMode.CONTAINS },
    firstName: { value: null, matchMode: FilterMatchMode.STARTS_WITH },
    lastName: { value: null, matchMode: FilterMatchMode.STARTS_WITH },
    studentId: { value: null, matchMode: FilterMatchMode.CONTAINS },
    department: { value: null, matchMode: FilterMatchMode.EQUALS }
  });
  const [globalFilterValue, setGlobalFilterValue] = useState('');

  const { showToast } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    try {
      const data = await getStudents();
      setStudents(data);
    } catch (error) {
      showToast('error', 'Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  const onGlobalFilterChange = (e) => {
    const value = e.target.value;
    let _filters = { ...filters };
    _filters['global'].value = value;
    setFilters(_filters);
    setGlobalFilterValue(value);
  };

  const renderHeader = () => {
    return (
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ margin: 0, color: '#333' }}>
          <i className="pi pi-users" style={{ marginRight: '8px' }}></i>
          Students
        </h2>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <span className="p-input-icon-left">
            <i className="pi pi-search" />
            <InputText
              value={globalFilterValue}
              onChange={onGlobalFilterChange}
              placeholder="Search students..."
              className="p-inputtext-sm"
            />
          </span>
          <Button
            label="Add Student"
            icon="pi pi-plus"
            className="p-button-primary p-button-sm"
            onClick={() => navigate('/students/new')}
          />
        </div>
      </div>
    );
  };

  const getDepartmentColor = (department) => {
    const colors = {
      'Computer Science': 'blue',
      'Mathematics': 'green',
      'Physics': 'purple',
      'Chemistry': 'orange',
      'Biology': 'teal'
    };
    return colors[department] || 'gray';
  };

  const departmentBodyTemplate = (rowData) => {
    return (
      <Tag 
        value={rowData.department} 
        severity={getDepartmentColor(rowData.department)}
      />
    );
  };

  const actionsBodyTemplate = (rowData) => {
    return (
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <Button
          icon="pi pi-eye"
          className="p-button-text p-button-sm"
          onClick={() => navigate(`/student/${rowData.studentId}`)}
          tooltip="View Profile"
        />
        <Button
          icon="pi pi-pencil"
          className="p-button-text p-button-sm p-button-success"
          onClick={() => navigate(`/students/edit/${rowData.id}`)}
          tooltip="Edit"
        />
        <Button
          icon="pi pi-qrcode"
          className="p-button-text p-button-sm p-button-info"
          onClick={() => navigate(`/students/edit/${rowData.id}`)}
          tooltip="Generate QR Code"
        />
        <Button
          icon="pi pi-trash"
          className="p-button-text p-button-sm p-button-danger"
          onClick={() => confirmDelete(rowData)}
          tooltip="Delete"
        />
      </div>
    );
  };

  const confirmDelete = (student) => {
    confirmDialog({
      message: `Are you sure you want to delete ${student.firstName} ${student.lastName}?`,
      header: 'Delete Confirmation',
      icon: 'pi pi-exclamation-triangle',
      acceptClassName: 'p-button-danger',
      accept: () => deleteStudentRecord(student.id),
      reject: () => {}
    });
  };

  const deleteStudentRecord = async (id) => {
    try {
      await deleteStudent(id);
      showToast('success', 'Success', 'Student deleted successfully');
      loadStudents();
    } catch (error) {
      showToast('error', 'Error', error.message);
    }
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '400px' }}>
        <ProgressSpinner />
      </div>
    );
  }

  return (
    <div>
      <ConfirmDialog />
      <DataTable
        value={students}
        paginator
        rows={10}
        rowsPerPageOptions={[5, 10, 25]}
        paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
        currentPageReportTemplate="Showing {first} to {last} of {totalRecords} students"
        filters={filters}
        filterDisplay="menu"
        globalFilterFields={['firstName', 'lastName', 'studentId', 'email', 'department']}
        header={renderHeader()}
        emptyMessage="No students found"
        responsiveLayout="scroll"
        className="p-datatable-sm"
      >
        <Column field="studentId" header="Student ID" sortable style={{ minWidth: '120px' }} />
        <Column field="firstName" header="First Name" sortable style={{ minWidth: '120px' }} />
        <Column field="lastName" header="Last Name" sortable style={{ minWidth: '120px' }} />
        <Column field="email" header="Email" sortable style={{ minWidth: '200px' }} />
        <Column field="phone" header="Phone" style={{ minWidth: '120px' }} />
        <Column field="department" header="Department" body={departmentBodyTemplate} sortable style={{ minWidth: '150px' }} />
        <Column field="course" header="Course" sortable style={{ minWidth: '120px' }} />
        <Column field="enrollmentYear" header="Enrollment Year" sortable style={{ minWidth: '120px' }} />
        <Column header="Actions" body={actionsBodyTemplate} style={{ minWidth: '200px' }} />
      </DataTable>
    </div>
  );
};

export default StudentList; 