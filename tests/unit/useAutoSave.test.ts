import { renderHook, act } from '@testing-library/react';
import useAutoSave from '../../src/hooks/useAutoSave';

describe('useAutoSave', () => {
  vi.useFakeTimers();

  it('should call onSave after the specified delay', () => {
    const onSave = vi.fn();
    const note = { id: '1', title: 'Test Note', content: 'Test Content', createdAt: new Date(), updatedAt: new Date() };
    const { result } = renderHook(() => useAutoSave({ note, onSave }));

    act(() => {
      vi.advanceTimersByTime(500);
    });

    expect(onSave).toHaveBeenCalledTimes(1);
    expect(onSave).toHaveBeenCalledWith('1', 'Test Note', 'Test Content');
  });

  it('should not call onSave if note is null', () => {
    const onSave = vi.fn();
    const { result } = renderHook(() => useAutoSave({ note: null, onSave }));

    act(() => {
      vi.advanceTimersByTime(500);
    });

    expect(onSave).not.toHaveBeenCalled();
  });

  it('should not call onSave if note content or title has not changed', () => {
    const onSave = vi.fn();
    const note = { id: '1', title: 'Test Note', content: 'Test Content', createdAt: new Date(), updatedAt: new Date() };
    const { result, rerender } = renderHook(() => useAutoSave({ note, onSave }));

    rerender({ note, onSave }); // Rerender with the same note

    act(() => {
      vi.advanceTimersByTime(500);
    });

    expect(onSave).not.toHaveBeenCalled();
  });
});