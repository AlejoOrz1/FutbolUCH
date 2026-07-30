import Swal from 'sweetalert2';

export const SwalDark = Swal.mixin({
  background: '#18181b',
  color: '#ffffff',
  confirmButtonColor: '#4f46e5',
  cancelButtonColor: '#3f3f46',
  customClass: {
    popup: 'rounded-2xl border border-zinc-800'
  }
});

export const SwalToast = Swal.mixin({
  toast: true,
  position: 'top-end',
  showConfirmButton: false,
  timer: 2500,
  timerProgressBar: true,
  background: '#18181b',
  color: '#ffffff',
  didOpen: (toast) => {
    toast.addEventListener('mouseenter', Swal.stopTimer);
    toast.addEventListener('mouseleave', Swal.resumeTimer);
  }
});
